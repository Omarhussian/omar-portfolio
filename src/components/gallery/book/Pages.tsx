import type { CSSProperties, ReactNode } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import type { PostMetadata } from "@/types/blog";
import type { ProjectId } from "../types";
import { EXHIBITS, findExhibit, isProjectId } from "../exhibits";
import { projects, type DialogId } from "../content";
import Artwork from "../Artwork";
import GalleryDialogBody from "../GalleryDialogBody";
import styles from "../dialog.module.css";

type RatioStyle = CSSProperties & { "--ratio": number };

export function plateNumber(id: DialogId): string {
  return String(EXHIBITS.findIndex((exhibit) => exhibit.id === id) + 1).padStart(2, "0");
}

/** Plates are printed on the verso, entries on the facing recto. */
function folio(id: DialogId, side: "verso" | "recto"): number {
  const plate = EXHIBITS.findIndex((exhibit) => exhibit.id === id) + 1;
  return plate * 2 + (side === "verso" ? 2 : 3);
}

export function entryTitle(id: DialogId): string {
  return isProjectId(id) ? projects[id].title : (findExhibit(id)?.title ?? "");
}

export function entryKicker(id: DialogId): string {
  return isProjectId(id) ? projects[id].category : (findExhibit(id)?.caption ?? "");
}

/** The piece in its mount, with the catalogue caption beneath. */
function Plate({ id }: { id: DialogId }) {
  const exhibit = findExhibit(id);
  if (!exhibit) return null;
  const style: RatioStyle = { "--ratio": exhibit.width / exhibit.height };

  return (
    <figure className={styles.plate}>
      <div className={styles.mount} style={style}>
        <div className={styles.canvas}>
          <Artwork id={id} active />
        </div>
      </div>
      <figcaption className={styles.plateCaption}>
        <span className={styles.plateLabel}>Plate {plateNumber(id)}.</span>{" "}
        <cite className={styles.plateTitle}>{exhibit.title}</cite>, {exhibit.caption}
      </figcaption>
    </figure>
  );
}

interface CornerProps {
  target: ProjectId;
  dir: "prev" | "next";
  /** Omitted on decorative copies of a page. */
  onTurn?: (id: ProjectId) => void;
}

/** A dog-eared page corner that turns to the neighbouring plate. */
export function Corner({ target, dir, onTurn }: CornerProps) {
  const className = `${styles.corner} ${dir === "next" ? styles.cornerNext : styles.cornerPrev}`;
  const content = (
    <>
      <span aria-hidden="true" className={styles.curl} />
      <span className={styles.cornerText}>
        {dir === "prev" && <ArrowLeft aria-hidden="true" className="size-3.5 shrink-0" />}
        <span className={styles.cornerTitle}>{findExhibit(target)?.title}</span>
        <span className={styles.cornerShort} aria-hidden="true">
          {dir === "next" ? "Next" : "Prev"}
        </span>
        {dir === "next" && <ArrowRight aria-hidden="true" className="size-3.5 shrink-0" />}
      </span>
    </>
  );

  if (!onTurn) return <span className={className}>{content}</span>;
  return (
    <button
      type="button"
      className={className}
      onClick={() => onTurn(target)}
      aria-label={`${dir === "prev" ? "Previous" : "Next"} project: ${projects[target].title}`}
    >
      {content}
    </button>
  );
}

/** Close control; decorative copies get an inert look-alike. */
export function CloseMark({ onClose }: { onClose?: () => void }) {
  if (!onClose) {
    return (
      <span className={styles.close}>
        <X aria-hidden="true" className="size-5" />
      </span>
    );
  }
  return (
    <button type="button" className={styles.close} onClick={onClose} aria-label="Close">
      <X aria-hidden="true" className="size-5" />
    </button>
  );
}

export interface PageParts {
  id: DialogId;
  posts: PostMetadata[];
  /** The live h2, or a plain copy on decorative pages. */
  heading: ReactNode;
  close: ReactNode;
  prev: ReactNode;
  next: ReactNode;
}

export function CopyHeading({ id }: { id: DialogId }) {
  return <p className={styles.title}>{entryTitle(id)}</p>;
}

/** Left page of the spread: the plate. */
export function PlatePage({ id, prev }: Pick<PageParts, "id" | "prev">) {
  return (
    <>
      <header className={styles.runningHead}>
        <span className={styles.runningTitle}>Catalogue of Works</span>
        <span className={styles.runningTitle}>Plate {plateNumber(id)}</span>
      </header>
      <div key={id} className={styles.plateArea}>
        <Plate id={id} />
      </div>
      <footer className={styles.folio}>
        {prev}
        <span className={styles.folioNumber}>{folio(id, "verso")}</span>
      </footer>
    </>
  );
}

/** Right page of the spread: the catalogue entry. */
export function TextPage({ id, posts, heading, close, next }: Omit<PageParts, "prev">) {
  return (
    <>
      <header className={styles.runningHead}>
        <p className={styles.kicker}>{entryKicker(id)}</p>
        {close}
      </header>
      <div key={id} className={styles.scroll} tabIndex={-1}>
        {heading}
        <GalleryDialogBody id={id} posts={posts} />
      </div>
      <footer className={styles.folio}>
        <span className={styles.folioNumber}>{folio(id, "recto")}</span>
        {next}
      </footer>
    </>
  );
}

/** Small screens: one page, plate above the entry. */
export function SinglePage({ id, posts, heading, close, prev, next }: PageParts) {
  return (
    <>
      <header className={styles.runningHead}>
        <p className={styles.kicker}>{entryKicker(id)}</p>
        {close}
      </header>
      <div key={id} className={styles.scroll} tabIndex={-1}>
        <Plate id={id} />
        {heading}
        <GalleryDialogBody id={id} posts={posts} />
      </div>
      <footer className={styles.folio}>
        {prev}
        <span className={styles.folioNumber}>{folio(id, "recto")}</span>
        {next}
      </footer>
    </>
  );
}

/** The closed cloth hardcover, with its endpaper on the inside. */
export function Cover({ id }: { id: DialogId }) {
  return (
    <div className={styles.cover} aria-hidden="true">
      <div className={styles.coverFront}>
        <span className={styles.spine} />
        <div className={styles.coverPanel}>
          <p className={styles.coverEyebrow}>Exhibition catalogue</p>
          <p className={styles.coverName}>
            Omar
            <br />
            Hussain
          </p>
          <p className={styles.coverSub}>Catalogue of Works</p>
          <p className={styles.coverPlate}>Plate No. {plateNumber(id)}</p>
        </div>
      </div>
      <div className={styles.coverBack} />
    </div>
  );
}
