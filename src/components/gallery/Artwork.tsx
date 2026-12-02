"use client";

import { memo, useId, type ComponentType } from "react";
import s from "./art.module.css";
import { Banks } from "./artworks/Banks";
import { ArtDefs, C, type PieceProps } from "./artworks/parts";
import { CuratorDesk, Portrait, TimelineWall } from "./artworks/People";
import { ArcadeCabinet, ReadingBench, Workbench } from "./artworks/Studio";
import { UnfinishedSculpture, WallOfEyes } from "./artworks/Systems";
import { Road, Sky } from "./artworks/Travel";
import { findExhibit } from "./exhibits";
import type { ExhibitId } from "./types";

const PIECES: Record<ExhibitId, ComponentType<PieceProps>> = {
  banks: Banks,
  hertz: Road,
  aegean: Sky,
  vault: UnfinishedSculpture,
  parmax: WallOfEyes,
  about: Portrait,
  experience: TimelineWall,
  skills: Workbench,
  articles: ReadingBench,
  collaborate: CuratorDesk,
  arcade: ArcadeCabinet,
};

interface ArtworkProps {
  id: ExhibitId;
  /** The character is close enough to wake the piece. */
  active: boolean;
}

function Artwork({ id, active }: ArtworkProps) {
  const p = `art${useId().replace(/\W/g, "")}`;
  const exhibit = findExhibit(id);
  const Piece = PIECES[id];
  if (!exhibit) return null;

  return (
    <svg
      className={s.art}
      viewBox={`0 0 ${exhibit.width} ${exhibit.height}`}
      data-active={active}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke={C.ink}
      strokeWidth="3"
      strokeLinejoin="round"
    >
      <ArtDefs p={p} />
      <Piece p={p} />
    </svg>
  );
}

export default memo(Artwork);
