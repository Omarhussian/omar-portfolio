"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { PostMetadata } from "@/types/blog";
import type { ProjectId } from "./types";
import { isProjectId } from "./exhibits";
import { PROJECT_ORDER, type DialogId } from "./content";
import {
  CloseMark,
  CopyHeading,
  Corner,
  Cover,
  PlatePage,
  SinglePage,
  TextPage,
  entryTitle,
} from "./book/Pages";
import { useMediaQuery } from "./book/useMediaQuery";
import styles from "./dialog.module.css";

interface GalleryDialogProps {
  id: DialogId;
  posts: PostMetadata[];
  onClose: () => void;
  onNavigate: (id: ProjectId) => void;
}

type Phase = "opening" | "open" | "closing";
type Side = "left" | "right" | "single";

interface Turn {
  from: DialogId;
  dir: "forward" | "backward";
  /** Restarts the leaf if another turn lands mid-flight. */
  n: number;
}

/** Keep in step with the keyframe durations in dialog.module.css. */
const TIMING = {
  full: { open: 1000, close: 950, turn: 600 },
  reduce: { open: 180, close: 170, turn: 0 },
} as const;

const SINGLE_PAGE_QUERY = "(max-width: 719px), (max-height: 559px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function neighbours(id: DialogId): { prev: ProjectId; next: ProjectId } | null {
  if (!isProjectId(id)) return null;
  const index = PROJECT_ORDER.indexOf(id);
  const count = PROJECT_ORDER.length;
  return {
    prev: PROJECT_ORDER[(index + count - 1) % count],
    next: PROJECT_ORDER[(index + 1) % count],
  };
}

function direction(from: ProjectId, to: ProjectId): Turn["dir"] {
  const count = PROJECT_ORDER.length;
  const step = (PROJECT_ORDER.indexOf(to) - PROJECT_ORDER.indexOf(from) + count) % count;
  return step === 1 ? "forward" : "backward";
}

function isTypingTarget(target: EventTarget): boolean {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || target.closest("input, textarea, select") !== null)
  );
}

/** Mounted only while open; the parent restores focus after it unmounts. */
export default function GalleryDialog({ id, posts, onClose, onNavigate }: GalleryDialogProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const pressedBackdrop = useRef(false);
  const closedRef = useRef(false);
  const onCloseRef = useRef(onClose);

  const single = useMediaQuery(SINGLE_PAGE_QUERY);
  const reduced = useMediaQuery(REDUCED_MOTION_QUERY);
  const timing = reduced ? TIMING.reduce : TIMING.full;

  const [phase, setPhase] = useState<Phase>("opening");
  const [shownId, setShownId] = useState(id);
  const [turn, setTurn] = useState<Turn | null>(null);

  // A new entry arrived: turn the leaf from the one that was showing.
  if (shownId !== id) {
    setShownId(id);
    setTurn(
      !reduced && phase !== "closing" && isProjectId(shownId) && isProjectId(id)
        ? { from: shownId, dir: direction(shownId, id), n: (turn?.n ?? 0) + 1 }
        : null,
    );
  }

  const pager = neighbours(id);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    return () => dialog.close();
  }, []);

  // Focus the title, not the X: a held Enter that opened the piece would
  // otherwise auto-repeat onto the close button. Switching between spread and
  // single page (or motion settings) remounts the heading, so refocus then too.
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, [id, single, reduced]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setPhase((current) => (current === "opening" ? "open" : current));
    }, timing.open);
    return () => window.clearTimeout(timer);
  }, [timing.open]);

  useEffect(() => {
    if (!turn) return;
    const timer = window.setTimeout(() => setTurn(null), timing.turn);
    return () => window.clearTimeout(timer);
  }, [turn, timing.turn]);

  /** Calls onClose exactly once. */
  const finish = useCallback(() => {
    if (closedRef.current) return;
    closedRef.current = true;
    onCloseRef.current();
  }, []);

  // The book shuts first; the parent hears about it once it has.
  useEffect(() => {
    if (phase !== "closing") return;
    const timer = window.setTimeout(finish, timing.close);
    return () => window.clearTimeout(timer);
  }, [phase, timing.close, finish]);

  const requestClose = useCallback(() => {
    if (closedRef.current) return;
    setTurn(null);
    setPhase("closing");
  }, []);

  const turnTo = useCallback(
    (target: ProjectId) => {
      if (turn || phase === "closing") return;
      onNavigate(target);
    },
    [turn, phase, onNavigate],
  );

  function page(pageId: DialogId, side: Side, live: boolean) {
    const parts = neighbours(pageId);
    const heading = live ? (
      <h2 ref={headingRef} id={titleId} className={styles.title} tabIndex={-1}>
        {entryTitle(pageId)}
      </h2>
    ) : (
      <CopyHeading id={pageId} />
    );
    const onTurn = live ? turnTo : undefined;
    const prev = parts && <Corner target={parts.prev} dir="prev" onTurn={onTurn} />;
    const next = parts && <Corner target={parts.next} dir="next" onTurn={onTurn} />;
    const close = <CloseMark onClose={live ? requestClose : undefined} />;

    if (side === "left") return <PlatePage id={pageId} prev={prev} />;
    if (side === "right") {
      return (
        <TextPage id={pageId} posts={posts} heading={heading} close={close} next={next} />
      );
    }
    return (
      <SinglePage
        id={pageId}
        posts={posts}
        heading={heading}
        close={close}
        prev={prev}
        next={next}
      />
    );
  }

  function copy(pageId: DialogId, side: Side, className: string) {
    return (
      <div className={`${styles.page} ${className}`} data-side={side}>
        {page(pageId, side, false)}
      </div>
    );
  }

  function turnLayer(active: Turn) {
    const { from, dir, n } = active;
    if (single) {
      // Forward lifts the old page away; backward lays the new one down over it.
      return (
        <>
          {dir === "backward" && (
            <div className={styles.stale} data-side="single" inert aria-hidden="true">
              {copy(from, "single", "")}
            </div>
          )}
          <div key={n} className={styles.leaf} data-side="single" data-dir={dir} inert aria-hidden="true">
            {copy(dir === "forward" ? from : id, "single", styles.face)}
          </div>
        </>
      );
    }

    // The leaf starts on one side showing the old page and lands on the
    // other showing the new one; the landing side keeps the old page until then.
    const start: Side = dir === "forward" ? "right" : "left";
    const land: Side = dir === "forward" ? "left" : "right";
    return (
      <>
        <div className={styles.stale} data-side={land} inert aria-hidden="true">
          {copy(from, land, "")}
        </div>
        <div key={n} className={styles.leaf} data-side={start} data-dir={dir} inert aria-hidden="true">
          {copy(from, start, styles.face)}
          {copy(id, land, `${styles.face} ${styles.faceBack}`)}
        </div>
      </>
    );
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby={titleId}
      data-phase={phase}
      data-layout={single ? "single" : "spread"}
      data-motion={reduced ? "reduce" : "full"}
      // Keydown stays here so typing and arrows never reach the gallery.
      // Keyup is let through so a key held while opening is still released.
      onKeyDown={(event) => {
        event.stopPropagation();
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        if (!pager || phase !== "open" || event.defaultPrevented) return;
        if (isTypingTarget(event.target)) return;
        event.preventDefault();
        turnTo(event.key === "ArrowLeft" ? pager.prev : pager.next);
      }}
      onCancel={(event) => {
        if (event.target !== event.currentTarget) return;
        event.preventDefault();
        requestClose();
      }}
      // Browsers may force-close on a repeated Esc without a cancelable event.
      // `open` is checked because Strict Mode's close/showModal also fires this.
      onClose={(event) => {
        if (event.target === event.currentTarget && !event.currentTarget.open) finish();
      }}
      // Both ends of the click must be on the backdrop, so dragging a text
      // selection out of the book does not close it.
      onPointerDown={(event) => {
        pressedBackdrop.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget && pressedBackdrop.current) requestClose();
      }}
    >
      <article className={styles.book}>
        {single ? (
          <div className={styles.board} data-side="single">
            <div key={reduced ? id : undefined} className={styles.page} data-side="single">
              {page(id, "single", true)}
            </div>
          </div>
        ) : (
          <>
            <div className={`${styles.board} ${styles.reveal}`} data-side="left">
              <div key={reduced ? id : undefined} className={styles.page} data-side="left">
                {page(id, "left", true)}
              </div>
            </div>
            <div className={styles.board} data-side="right">
              <div key={reduced ? id : undefined} className={styles.page} data-side="right">
                {page(id, "right", true)}
              </div>
            </div>
          </>
        )}
        {turn && turnLayer(turn)}
        <span aria-hidden="true" className={`${styles.ribbon} ${single ? "" : styles.reveal}`} />
        {!reduced && phase !== "open" && <Cover id={id} />}
      </article>
    </dialog>
  );
}
