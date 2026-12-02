"use client";

import Link from "next/link";
import { Github, Linkedin } from "lucide-react";
import type { RefObject } from "react";
import { EXHIBITS } from "./exhibits";
import { mapFraction, markerTransform } from "./useWalker";
import type { ExhibitId } from "./types";
import styles from "./stage.module.css";

interface TopBarProps {
  nearestId: ExhibitId | null;
  initialX: number;
  markerRef: RefObject<HTMLSpanElement | null>;
  onWalkTo(id: ExhibitId): void;
  onHome(): void;
  onCollaborate(): void;
}

export default function TopBar({
  nearestId,
  initialX,
  markerRef,
  onWalkTo,
  onHome,
  onCollaborate,
}: TopBarProps) {
  return (
    <header className={styles.topBar}>
      <button
        type="button"
        className={styles.brand}
        aria-label="Omar Hussain, walk back to the entrance"
        onClick={(event) => {
          if (event.detail > 0) event.currentTarget.blur();
          onHome();
        }}
      >
        <span className={styles.brandFull} aria-hidden="true">Omar Hussain</span>
        <span className={styles.brandShort} aria-hidden="true">OH</span>
      </button>

      <nav className={styles.map} aria-label="Gallery map">
        <span className={styles.mapLine} aria-hidden="true" />
        <span
          ref={markerRef}
          className={styles.markerTrack}
          style={{ transform: markerTransform(initialX) }}
          aria-hidden="true"
        >
          <span className={styles.marker} />
        </span>
        <ul className={styles.mapDots}>
          {EXHIBITS.map((exhibit) => (
            <li
              key={exhibit.id}
              className={styles.mapStop}
              style={{ left: `${(mapFraction(exhibit.x) * 100).toFixed(3)}%` }}
            >
              <button
                type="button"
                className={styles.mapDot}
                data-active={exhibit.id === nearestId}
                aria-label={`Walk to ${exhibit.title}`}
                aria-current={exhibit.id === nearestId ? "location" : undefined}
                onClick={(event) => {
                  // Pointer users keep E / Enter for the exhibit, not this dot.
                  if (event.detail > 0) event.currentTarget.blur();
                  onWalkTo(exhibit.id);
                }}
              >
                <span className={styles.mapTip} aria-hidden="true">{exhibit.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className={styles.actions}>
        <Link href="/classic" className={styles.action}>List view</Link>
        <a
          href="https://github.com/Omarhussian"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.iconAction}
          aria-label="GitHub (opens in a new tab)"
        >
          <Github size={18} aria-hidden="true" />
        </a>
        <a
          href="https://www.linkedin.com/in/alhussain23/"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.iconAction}
          aria-label="LinkedIn (opens in a new tab)"
        >
          <Linkedin size={18} aria-hidden="true" />
        </a>
        <button type="button" className={styles.primaryAction} onClick={onCollaborate}>
          Collaborate
        </button>
      </div>
    </header>
  );
}
