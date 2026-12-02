"use client";

import { memo, useCallback, useState } from "react";
import type { CSSProperties, FocusEvent, MouseEvent } from "react";
import Artwork from "./Artwork";
import Character from "./Character";
import Ambient from "./Ambient";
import { FloorLayer, ForegroundLayer, WallLayer } from "./GalleryBackdrop";
import TopBar from "./TopBar";
import {
  CHARACTER_HEIGHT,
  CHARACTER_WIDTH,
  EXHIBITS,
  GROUND_Y,
  WALL_BASE_Y,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from "./exhibits";
import { STAND_OFFSET, characterTransform, startX, useWalker } from "./useWalker";
import type { Exhibit, ExhibitId } from "./types";
import styles from "./stage.module.css";

interface GalleryStageProps {
  openId: ExhibitId | null;
  onOpen(id: ExhibitId): void;
  initialId: ExhibitId | null;
}

const WORLD_SIZE: CSSProperties = { width: WORLD_WIDTH, height: WORLD_HEIGHT };

interface ExhibitItemProps {
  exhibit: Exhibit;
  active: boolean;
  onOpen(id: ExhibitId): void;
  onVisit(id: ExhibitId, options: { open?: boolean; quick?: boolean }): void;
}

const ExhibitItem = memo(function ExhibitItem({
  exhibit,
  active,
  onOpen,
  onVisit,
}: ExhibitItemProps) {
  const { id, title, caption, action, x, y, width, height } = exhibit;
  const left = x - width / 2;
  const onFloor = y + height > WALL_BASE_Y;
  // Wall labels hang under the frame's left side, clear of where the character
  // stands. Floor pieces get theirs on the wall above, clear of the prompt.
  const labelStyle: CSSProperties = onFloor
    ? { left: x, bottom: WORLD_HEIGHT - y + 36 }
    : {
        left,
        top: y + height + 16,
        maxWidth: width / 2 + STAND_OFFSET - CHARACTER_WIDTH / 2 - 8,
      };

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (event.detail === 0) onOpen(id);
    else onVisit(id, { open: true });
  }

  function handleFocus(event: FocusEvent<HTMLButtonElement>) {
    if (event.currentTarget.matches(":focus-visible")) onVisit(id, { quick: true });
  }

  return (
    <li>
      <button
        type="button"
        data-exhibit={id}
        data-active={active}
        className={styles.exhibit}
        style={{ left, top: y, width, height }}
        aria-label={`${title}. ${caption}. ${action}`}
        aria-haspopup="dialog"
        onClick={handleClick}
        onFocus={handleFocus}
      >
        <span className={styles.art} aria-hidden="true">
          <Artwork id={id} active={active} />
        </span>
        {active && (
          <span className={styles.prompt} aria-hidden="true">
            <span className={styles.keyHint}>
              Press <kbd className={styles.key}>E</kbd> to {action.toLowerCase()}
            </span>
            <span className={styles.tapHint}>Tap to {action.toLowerCase()}</span>
          </span>
        )}
      </button>
      <p
        className={styles.label}
        data-floor={onFloor}
        style={labelStyle}
      >
        <span className={styles.labelTitle}>{title}</span>
        <span className={styles.labelCaption}>{caption}</span>
      </p>
    </li>
  );
});

export default function GalleryStage({ openId, onOpen, initialId }: GalleryStageProps) {
  // Captured once: the walker writes these transforms directly afterwards, so the
  // values React renders must never change.
  const [initialX] = useState(() => startX(initialId));
  const [hasMoved, setHasMoved] = useState(false);
  const handleFirstMove = useCallback(() => setHasMoved(true), []);

  const {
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
  } = useWalker({
    initialId,
    disabled: openId !== null,
    onOpen,
    onFirstMove: handleFirstMove,
  });

  // Before hydration the room is unscaled; this keeps the character in view.
  const firstCamera: CSSProperties = {
    transform: `translate3d(min(0px, calc(50vw - ${initialX}px)), 0, 0)`,
  };

  return (
    <div className={styles.frame} inert={openId !== null}>
      <TopBar
        nearestId={nearestId}
        initialX={initialX}
        markerRef={markerRef}
        onWalkTo={goTo}
        onHome={goHome}
        onCollaborate={() => onOpen("collaborate")}
      />

      <section ref={stageRef} className={styles.stage} aria-label="Gallery">
        <div ref={cameraRef} className={styles.camera} style={firstCamera}>
          <div ref={worldRef} className={styles.world} style={WORLD_SIZE}>
            <div className={styles.layer} aria-hidden="true"><WallLayer /></div>
            <div className={styles.layer} aria-hidden="true"><FloorLayer /></div>
            <div className={styles.layer} aria-hidden="true">
              <Ambient nearestId={nearestId} walking={walking} />
            </div>

            <div className={styles.entrance}>
              <h1 className={styles.entranceName}>Omar Hussain</h1>
              <p className={styles.entranceRole}>Senior Front-End Engineer</p>
              <p className={styles.entranceMeta}>Cairo, Egypt · Since 2019</p>
            </div>

            <ul className={styles.exhibits}>
              {EXHIBITS.map((exhibit) => (
                <ExhibitItem
                  key={exhibit.id}
                  exhibit={exhibit}
                  active={exhibit.id === nearestId}
                  onOpen={onOpen}
                  onVisit={goTo}
                />
              ))}
            </ul>

            <div
              ref={characterRef}
              className={styles.character}
              style={{
                top: GROUND_Y - CHARACTER_HEIGHT,
                width: CHARACTER_WIDTH,
                height: CHARACTER_HEIGHT,
                transform: characterTransform(initialX),
              }}
              aria-hidden="true"
            >
              <Character
                walking={walking}
                facing={facing}
                looking={nearestId !== null && !walking}
                running={running}
                hopCount={hopCount}
                nearestId={nearestId}
                disabled={openId !== null}
              />
            </div>
          </div>
        </div>

        <div ref={foregroundCameraRef} className={styles.foreground} aria-hidden="true">
          <div ref={foregroundWorldRef} className={styles.world} style={WORLD_SIZE}>
            <ForegroundLayer />
          </div>
        </div>

        {!hasMoved && openId === null && (
          <p className={styles.hint}>
            <span className={styles.keyHint}>
              <kbd className={styles.key}>←</kbd> <kbd className={styles.key}>→</kbd> / A–D walk · Shift run · Space / W / ↑ hop
            </span>
            <span className={styles.tapHint}>Drag, or hold an edge, to walk</span>
          </p>
        )}
      </section>
    </div>
  );
}
