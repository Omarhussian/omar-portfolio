"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import {
  CHARACTER_WIDTH,
  EXHIBITS,
  MAX_X,
  MIN_X,
  REACH,
  START_X,
  WALK_SPEED,
  WORLD_HEIGHT,
  WORLD_WIDTH,
  findExhibit,
} from "./exhibits";
import type { Exhibit, ExhibitId, Facing } from "./types";

/** The character stops to the right of a piece's centre, leaving art and label clear. */
export const STAND_OFFSET = 130;

const FOREGROUND_RATE = 1.25;
const ACCELERATION = 1900;
const CAMERA_RATE = 6;
/** Below this many visible units the camera frames the exhibit while standing. */
const NARROW_VIEW = 900;
const MAX_FRAME_SECONDS = 0.05;
/** Fast travel: a trip of any length takes about this long. */
const TRIP_SECONDS = 2;
const FOCUS_TRIP_SECONDS = 0.6;
const TAP_SLOP = 10;
const HOLD_DELAY_MS = 180;
const DRAG_GAIN = 1.5;

const INTERACTIVE =
  'a[href], button, input, select, textarea, summary, [role="button"], [role="link"], [contenteditable]:not([contenteditable="false"])';
const TYPING =
  'input, select, textarea, [contenteditable]:not([contenteditable="false"])';

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function clampX(x: number): number {
  return clamp(x, MIN_X, MAX_X);
}

function standX(exhibit: Exhibit): number {
  return clampX(exhibit.x + STAND_OFFSET);
}

function findNearest(x: number): Exhibit | null {
  let best: Exhibit | null = null;
  let bestDistance = REACH;
  for (const exhibit of EXHIBITS) {
    const distance = Math.abs(exhibit.x - x);
    if (distance <= bestDistance) {
      best = exhibit;
      bestDistance = distance;
    }
  }
  return best;
}

const MAP_STOPS = [MIN_X, ...EXHIBITS.map((exhibit) => exhibit.x), WORLD_WIDTH];

/** Mini map position, 0..1. Exhibits are evenly spaced so every dot has room. */
export function mapFraction(x: number): number {
  const last = MAP_STOPS.length - 1;
  for (let i = 1; i <= last; i += 1) {
    const from = MAP_STOPS[i - 1];
    const to = MAP_STOPS[i];
    if (x <= to) return (i - 1 + clamp((x - from) / (to - from), 0, 1)) / last;
  }
  return 1;
}

export function startX(initialId: ExhibitId | null): number {
  const exhibit = findExhibit(initialId);
  return exhibit ? standX(exhibit) : START_X;
}

export function characterTransform(x: number): string {
  return `translate3d(${(x - CHARACTER_WIDTH / 2).toFixed(2)}px, 0, 0)`;
}

export function markerTransform(x: number): string {
  return `translate3d(${(mapFraction(x) * 100).toFixed(3)}%, 0, 0)`;
}

function walkDirection(event: KeyboardEvent): -1 | 0 | 1 {
  if (event.key === "ArrowLeft") return -1;
  if (event.key === "ArrowRight") return 1;
  const letter = letterOf(event);
  if (letter === "a") return -1;
  if (letter === "d") return 1;
  return 0;
}

/** The typed Latin letter, or the physical key on layouts such as Arabic. */
function letterOf(event: KeyboardEvent): string {
  const key = event.key.toLowerCase();
  if (/^[a-z]$/.test(key)) return key;
  return key.length === 1 && event.code.startsWith("Key")
    ? event.code.slice(3).toLowerCase()
    : "";
}

interface GoToOptions {
  open?: boolean;
  /** Get there promptly, used when keyboard focus moves. */
  quick?: boolean;
}

interface Engine {
  goTo(id: ExhibitId, options: GoToOptions): void;
  goHome(): void;
  stop(): void;
  place(x: number): void;
  hasMoved(): boolean;
}

interface Trip {
  x: number;
  speed: number;
  onArrive: (() => void) | null;
}

interface Gesture {
  pointerId: number;
  startClientX: number;
  startClientY: number;
  startWorldX: number;
  mode: "pending" | "hold" | "drag";
  timer: number;
}

interface WalkerOptions {
  initialId: ExhibitId | null;
  /** True while a popup is open: movement stops and input is ignored. */
  disabled: boolean;
  onOpen(id: ExhibitId): void;
  onFirstMove(): void;
}

export interface Walker {
  stageRef: RefObject<HTMLElement | null>;
  cameraRef: RefObject<HTMLDivElement | null>;
  worldRef: RefObject<HTMLDivElement | null>;
  foregroundCameraRef: RefObject<HTMLDivElement | null>;
  foregroundWorldRef: RefObject<HTMLDivElement | null>;
  characterRef: RefObject<HTMLDivElement | null>;
  markerRef: RefObject<HTMLSpanElement | null>;
  walking: boolean;
  running: boolean;
  hopCount: number;
  facing: Facing;
  nearestId: ExhibitId | null;
  goTo(id: ExhibitId, options?: GoToOptions): void;
  goHome(): void;
}

export function useWalker({
  initialId,
  disabled,
  onOpen,
  onFirstMove,
}: WalkerOptions): Walker {
  const stageRef = useRef<HTMLElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const foregroundCameraRef = useRef<HTMLDivElement>(null);
  const foregroundWorldRef = useRef<HTMLDivElement>(null);
  const characterRef = useRef<HTMLDivElement>(null);
  const markerRef = useRef<HTMLSpanElement>(null);

  const [walking, setWalking] = useState(false);
  const [running, setRunning] = useState(false);
  const [hopCount, setHopCount] = useState(0);
  const [facing, setFacing] = useState<Facing>("right");
  const [nearestId, setNearestId] = useState<ExhibitId | null>(
    () => findNearest(startX(initialId))?.id ?? null,
  );

  const engineRef = useRef<Engine | null>(null);
  const positionRef = useRef(startX(initialId));
  const latestRef = useRef({ disabled, onOpen, onFirstMove });

  useLayoutEffect(() => {
    latestRef.current = { disabled, onOpen, onFirstMove };
    if (disabled) engineRef.current?.stop();
  }, [disabled, onOpen, onFirstMove]);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const camera = cameraRef.current;
    const world = worldRef.current;
    if (!stage || !camera || !world) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = motionQuery.matches;

    let x = positionRef.current;
    let velocity = 0;
    let cam = 0;
    let scale = 1;
    let view = WORLD_WIDTH;
    let trip: Trip | null = null;
    let holdDirection: -1 | 0 | 1 = 0;
    let gesture: Gesture | null = null;
    let suppressClick = false;
    let shiftHeld = false;
    let lastHop = -Infinity;
    const pressed = new Map<string, -1 | 1>();

    let frame = 0;
    let lastTime = 0;
    let moved = false;
    let nearest = findNearest(x);
    let shownWalking = false;
    let shownRunning = false;
    let shownFacing: Facing | null = null;
    let shownNearest: ExhibitId | null | undefined;

    const isDisabled = () => latestRef.current.disabled;

    function inputDirection(): number {
      // The most recently pressed key wins when both directions are held.
      let direction = 0;
      for (const value of pressed.values()) direction = value;
      return direction || holdDirection;
    }

    function cameraTarget(): number {
      let focus = x;
      if (view < NARROW_VIEW && nearest && !trip && inputDirection() === 0) {
        const slack = Math.max(0, view / 2 - CHARACTER_WIDTH / 2 - 10);
        focus = clamp(nearest.x, x - slack, x + slack);
      }
      return clamp(focus - view / 2, 0, Math.max(0, WORLD_WIDTH - view));
    }

    function write() {
      const foregroundRate = reduced ? 1 : FOREGROUND_RATE;
      if (camera) {
        camera.style.transform = `translate3d(${(-cam * scale).toFixed(2)}px, 0, 0)`;
      }
      if (foregroundCameraRef.current) {
        foregroundCameraRef.current.style.transform = `translate3d(${(-cam * foregroundRate * scale).toFixed(2)}px, 0, 0)`;
      }
      if (characterRef.current) {
        characterRef.current.style.transform = characterTransform(x);
      }
      if (markerRef.current) markerRef.current.style.transform = markerTransform(x);
    }

    function report(direction: number) {
      positionRef.current = x;
      nearest = findNearest(x);
      const isWalking = Math.abs(velocity) > 10;
      if (isWalking !== shownWalking) {
        shownWalking = isWalking;
        setWalking(isWalking);
      }
      const isRunning = isWalking && shiftHeld;
      if (isRunning !== shownRunning) {
        shownRunning = isRunning;
        setRunning(isRunning);
      }
      // Standing near a piece, turn to look at it; otherwise face the way we walk.
      const lookAt = !isWalking && direction === 0 && nearest ? nearest.x - x : 0;
      const turn = Math.abs(lookAt) > 4 ? Math.sign(lookAt) : direction;
      if (turn !== 0) {
        const next: Facing = turn < 0 ? "left" : "right";
        if (next !== shownFacing) {
          shownFacing = next;
          setFacing(next);
        }
      }
      const id = nearest?.id ?? null;
      if (id !== shownNearest) {
        shownNearest = id;
        setNearestId(id);
      }
    }

    function markMoved() {
      if (moved) return;
      moved = true;
      latestRef.current.onFirstMove();
    }

    function wake() {
      if (frame !== 0) return;
      lastTime = performance.now();
      frame = requestAnimationFrame(step);
    }

    function step(now: number) {
      frame = 0;
      const dt = clamp((now - lastTime) / 1000, 0, MAX_FRAME_SECONDS);
      lastTime = now;

      const direction = inputDirection();
      let desired = 0;
      let acceleration = ACCELERATION;
      if (direction !== 0) {
        desired = direction * WALK_SPEED * (shiftHeld ? 1.8 : 1);
      } else if (trip) {
        const distance = trip.x - x;
        acceleration = Math.max(ACCELERATION, trip.speed * 4);
        desired =
          Math.sign(distance) *
          Math.min(trip.speed * (shiftHeld ? 1.8 : 1), Math.sqrt(1.6 * acceleration * Math.abs(distance)));
      }
      const change = acceleration * dt;
      velocity += clamp(desired - velocity, -change, change);

      const before = x;
      x = clampX(x + velocity * dt);
      let arrived: (() => void) | null = null;
      if (direction !== 0) {
        if ((x === MIN_X && velocity < 0) || (x === MAX_X && velocity > 0)) velocity = 0;
      } else if (trip) {
        const remaining = trip.x - x;
        if (Math.abs(remaining) < 0.5 || Math.sign(remaining) !== Math.sign(trip.x - before)) {
          x = trip.x;
          velocity = 0;
          arrived = trip.onArrive;
          trip = null;
        }
      }
      if (x !== before) markMoved();

      report(direction || Math.sign(desired));

      const target = cameraTarget();
      if (reduced || Math.abs(target - cam) < 0.1) cam = target;
      else cam += (target - cam) * (1 - Math.exp(-CAMERA_RATE * dt));
      write();

      const blocked =
        direction === 0 || (direction < 0 ? x === MIN_X : x === MAX_X);
      if (velocity !== 0 || trip || !blocked || cam !== target) {
        frame = requestAnimationFrame(step);
      }
      if (arrived && !isDisabled()) arrived();
    }

    function place(nextX: number, snapCamera: boolean) {
      const direction = Math.sign(nextX - x);
      x = clampX(nextX);
      velocity = 0;
      trip = null;
      report(direction);
      if (snapCamera || reduced) cam = cameraTarget();
      write();
      wake();
    }

    function travel(nextX: number, seconds: number, onArrive: (() => void) | null) {
      const destination = clampX(nextX);
      holdDirection = 0;
      pressed.clear();
      if (reduced) {
        if (destination !== x) markMoved();
        place(destination, true);
        onArrive?.();
        return;
      }
      trip = {
        x: destination,
        speed: Math.max(WALK_SPEED, Math.abs(destination - x) / seconds),
        onArrive,
      };
      wake();
    }

    /** Wheel and drag: continuous steering rather than a trip with a purpose. */
    function steer(nextX: number) {
      const destination = clampX(nextX);
      trip = {
        x: destination,
        speed: clamp(Math.abs(destination - x) / 0.3, WALK_SPEED, 2400),
        onArrive: null,
      };
      wake();
    }

    function endGesture() {
      if (!gesture) return;
      window.clearTimeout(gesture.timer);
      gesture = null;
      holdDirection = 0;
    }

    function releaseInputs() {
      shiftHeld = false;
      pressed.clear();
      endGesture();
      holdDirection = 0;
      wake();
    }

    function stop() {
      shiftHeld = false;
      pressed.clear();
      endGesture();
      holdDirection = 0;
      trip = null;
      velocity = 0;
      report(0);
      wake();
    }

    function measure() {
      if (!stage || !world) return;
      const width = stage.clientWidth;
      const height = stage.clientHeight;
      if (width === 0 || height === 0) return;
      scale = height / WORLD_HEIGHT;
      view = width / scale;
      world.style.transform = `scale(${scale})`;
      stage.style.setProperty("--s", scale.toFixed(4));
      if (foregroundWorldRef.current) {
        foregroundWorldRef.current.style.transform = `scale(${scale})`;
      }
      cam = cameraTarget();
      write();
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey || event.defaultPrevented) return;
      if (isDisabled()) return;
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest(TYPING)) return;

      shiftHeld = event.shiftKey;
      if (event.key === "Shift") {
        wake();
        return;
      }
      const hopKey = event.code === "Space" || event.key === "ArrowUp" || letterOf(event) === "w";
      if (hopKey) {
        // Leave ArrowUp completely visible to the window-level Konami listener.
        // Space on a focused control retains its native activation behavior.
        if (event.repeat || event.shiftKey || (event.code === "Space" && target?.closest(INTERACTIVE))) return;
        if (event.key !== "ArrowUp") event.preventDefault();
        const now = performance.now();
        if (!reduced && now - lastHop >= 720) {
          lastHop = now;
          setHopCount((count) => count + 1);
          markMoved();
        }
        return;
      }

      const direction = walkDirection(event);
      if (direction !== 0) {
        event.preventDefault();
        // Walking away from a focused piece: let go of it so E and Enter act on
        // whatever the character reaches next. Tab still resumes from here.
        const focused = document.activeElement;
        if (focused instanceof HTMLElement && focused.closest("[data-exhibit]")) focused.blur();
        trip = null;
        if (!pressed.has(event.code)) pressed.set(event.code, direction);
        wake();
        return;
      }

      const isEnter = event.key === "Enter";
      if (event.repeat || (!isEnter && letterOf(event) !== "e")) return;
      const control = target?.closest(INTERACTIVE);
      // A focused exhibit handles Enter natively; E still works on it.
      if (control && (isEnter || !control.matches("[data-exhibit]"))) return;
      if (!nearest) return;
      event.preventDefault();
      const id = nearest.id;
      stop();
      latestRef.current.onOpen(id);
    }

    function onKeyUp(event: KeyboardEvent) {
      shiftHeld = event.shiftKey;
      if (event.key === "Meta") {
        // macOS never sends keyup for keys released while Command is down.
        pressed.clear();
      }
      pressed.delete(event.code);
      wake();
    }

    function onWheel(event: WheelEvent) {
      if (event.ctrlKey || isDisabled()) return;
      const raw =
        Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      if (raw === 0) return;
      event.preventDefault();
      const unit =
        event.deltaMode === WheelEvent.DOM_DELTA_LINE
          ? 16
          : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
            ? 400
            : 1;
      const from = trip && !trip.onArrive ? trip.x : x;
      // Keep a burst of inertia from queuing up a long trip.
      steer(clamp(from + raw * unit * 1.2, x - 900, x + 900));
    }

    function onPointerDown(event: PointerEvent) {
      if (event.isPrimary) suppressClick = false;
      if (event.pointerType === "mouse" || !event.isPrimary || isDisabled() || !stage) return;
      endGesture();
      const rect = stage.getBoundingClientRect();
      const local = event.clientX - rect.left;
      const edge = Math.min(96, rect.width * 0.22);
      const side: -1 | 0 | 1 = local < edge ? -1 : local > rect.width - edge ? 1 : 0;
      const current: Gesture = {
        pointerId: event.pointerId,
        startClientX: event.clientX,
        startClientY: event.clientY,
        startWorldX: x,
        mode: "pending",
        timer: 0,
      };
      if (side !== 0) {
        current.timer = window.setTimeout(() => {
          if (gesture !== current || current.mode !== "pending" || isDisabled()) return;
          current.mode = "hold";
          suppressClick = true;
          trip = null;
          holdDirection = side;
          wake();
        }, HOLD_DELAY_MS);
      }
      gesture = current;
    }

    function onPointerMove(event: PointerEvent) {
      if (!gesture || event.pointerId !== gesture.pointerId || gesture.mode === "hold") return;
      const dx = event.clientX - gesture.startClientX;
      const dy = event.clientY - gesture.startClientY;
      if (gesture.mode === "pending") {
        if (Math.hypot(dx, dy) < TAP_SLOP) return;
        window.clearTimeout(gesture.timer);
        gesture.mode = "drag";
        suppressClick = true;
      }
      // The room follows the finger: dragging left walks right.
      steer(gesture.startWorldX - (dx / scale) * DRAG_GAIN);
    }

    function onPointerEnd(event: PointerEvent) {
      if (!gesture || event.pointerId !== gesture.pointerId) return;
      if (event.type === "pointercancel") suppressClick = true;
      endGesture();
      wake();
    }

    function onClickCapture(event: MouseEvent) {
      // detail 0 is a keyboard or assistive-technology activation.
      if (!suppressClick || event.detail === 0) return;
      suppressClick = false;
      event.preventDefault();
      event.stopPropagation();
    }

    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || isDisabled() || !stage) return;
      if (event.target instanceof Element && event.target.closest(INTERACTIVE)) return;
      const rect = stage.getBoundingClientRect();
      travel((event.clientX - rect.left) / scale + cam, TRIP_SECONDS, null);
    }

    function onContextMenu(event: MouseEvent) {
      if (gesture) event.preventDefault();
    }

    function onMotionChange(event: MediaQueryListEvent) {
      reduced = event.matches;
      wake();
    }

    function onVisibility() {
      if (document.hidden) releaseInputs();
    }

    engineRef.current = {
      goTo(id, { open = false, quick = false }) {
        const exhibit = findExhibit(id);
        if (!exhibit || isDisabled()) return;
        const onArrive = open
          ? () => latestRef.current.onOpen(id)
          : null;
        if (onArrive && nearest?.id === id) {
          stop();
          onArrive();
          return;
        }
        travel(standX(exhibit), quick ? FOCUS_TRIP_SECONDS : TRIP_SECONDS, onArrive);
      },
      goHome() {
        if (!isDisabled()) travel(START_X, TRIP_SECONDS, null);
      },
      stop,
      place: (nextX) => place(nextX, true),
      hasMoved: () => moved,
    };

    measure();
    report(0);

    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    motionQuery.addEventListener("change", onMotionChange);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", releaseInputs);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerEnd);
    window.addEventListener("pointercancel", onPointerEnd);
    stage.addEventListener("pointerdown", onPointerDown);
    stage.addEventListener("wheel", onWheel, { passive: false });
    stage.addEventListener("click", onClickCapture, true);
    stage.addEventListener("click", onClick);
    stage.addEventListener("contextmenu", onContextMenu);

    return () => {
      cancelAnimationFrame(frame);
      frame = 0;
      endGesture();
      engineRef.current = null;
      observer.disconnect();
      motionQuery.removeEventListener("change", onMotionChange);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", releaseInputs);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerEnd);
      window.removeEventListener("pointercancel", onPointerEnd);
      stage.removeEventListener("pointerdown", onPointerDown);
      stage.removeEventListener("wheel", onWheel);
      stage.removeEventListener("click", onClickCapture, true);
      stage.removeEventListener("click", onClick);
      stage.removeEventListener("contextmenu", onContextMenu);
    };
  }, []);

  // A deep link resolved after hydration. Ignored once the visitor has moved, so
  // a parent that mirrors the live URL into initialId never teleports them.
  useEffect(() => {
    const engine = engineRef.current;
    if (initialId && engine && !engine.hasMoved()) engine.place(startX(initialId));
  }, [initialId]);

  const goTo = useCallback((id: ExhibitId, options: GoToOptions = {}) => {
    engineRef.current?.goTo(id, options);
  }, []);
  const goHome = useCallback(() => engineRef.current?.goHome(), []);

  return {
    stageRef,
    cameraRef,
    worldRef,
    foregroundCameraRef,
    foregroundWorldRef,
    characterRef,
    markerRef,
    walking,
    running,
    hopCount,
    facing,
    nearestId,
    goTo,
    goHome,
  };
}
