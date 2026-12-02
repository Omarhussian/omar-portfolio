"use client";

import { memo, type CSSProperties, type ReactNode } from "react";
import s from "./ambient.module.css";
import { C, noise } from "./artworks/parts";
import { SPOT_CONES, conePath, type SpotCone } from "./GalleryBackdrop";
import { WORLD_HEIGHT, WORLD_WIDTH } from "./exhibits";
import type { ExhibitId } from "./types";

interface AmbientProps {
  nearestId: ExhibitId | null;
  walking: boolean;
}

interface PivotProps {
  x: number;
  y: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

/** Rotates or scales its children about (x, y) without rewriting their coordinates. */
function Pivot({ x, y, className, style, children }: PivotProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={className} style={style}>
        <g transform={`translate(${-x} ${-y})`}>{children}</g>
      </g>
    </g>
  );
}

/* ---------- living light ---------- */

interface Mote {
  cx: string;
  cy: string;
  r: string;
  style: CSSProperties;
}

const MOTES_PER_CONE = 7;

/** Fixed positions inside each cone, so server and client agree. */
function motesFor(cone: SpotCone, index: number): Mote[] {
  return Array.from({ length: MOTES_PER_CONE }, (_, i) => {
    const seed = index * 101 + i * 13;
    const top = 78;
    const y = top + noise(seed) * (cone.bottom - top - 30);
    const spread = 12 + ((cone.half - 12) * (y - 60)) / (cone.bottom - 60);
    const x = cone.x + (noise(seed + 1) * 2 - 1) * spread * 0.8;
    return {
      cx: x.toFixed(1),
      cy: y.toFixed(1),
      r: (1.2 + noise(seed + 2) * 1.1).toFixed(2),
      style: {
        "--mx": `${((noise(seed + 3) * 2 - 1) * 9).toFixed(1)}px`,
        "--my": `${(-6 - noise(seed + 4) * 14).toFixed(1)}px`,
        "--md": `${(6 + noise(seed + 5) * 5).toFixed(1)}s`,
        "--ml": `${(-noise(seed + 6) * 8).toFixed(1)}s`,
      } as CSSProperties,
    };
  });
}

const CONES = SPOT_CONES.map((cone, i) => ({ cone, d: conePath(cone), motes: motesFor(cone, i) }));

function LivingLight({ nearestId }: { nearestId: ExhibitId | null }) {
  return (
    <g>
      {CONES.map(({ cone, d }) => (
        <g key={`beam-${cone.id}-${cone.x}`} className={s.cone} data-on={cone.id === nearestId}>
          <path d={d} fill={`url(#ambient-beam)`} stroke="none" />
          <ellipse cx={cone.x} cy={cone.floor ? 602 : 612} rx={cone.half - 10} ry="26" fill={C.raised} stroke="none" opacity=".9" />
        </g>
      ))}
      {CONES.map(({ cone, motes }) => (
        <g key={`motes-${cone.id}-${cone.x}`} className={s.motes} data-on={cone.id === nearestId}>
          <path
            d={`M${cone.x - 20} 76L${cone.x - 30} 88M${cone.x + 20} 76L${cone.x + 30} 88M${cone.x} 78V92`}
            stroke={C.graphite}
            strokeWidth="1.6"
          />
          {motes.map((m) => (
            <circle key={`${m.cx}-${m.cy}`} className={s.mote} style={m.style} cx={m.cx} cy={m.cy} r={m.r} fill={C.graphite} stroke="none" />
          ))}
        </g>
      ))}
    </g>
  );
}

/* ---------- the visitors' bench and its cat ---------- */

const BENCH_X = 1990;
const SEAT_Y = 546;

function Bench() {
  const x = BENCH_X;
  return (
    <g strokeWidth="2.6">
      <path d={`M${x - 92} 602H${x + 92}L${x + 80} 594H${x - 80}Z`} fill="url(#ambient-hatch)" stroke="none" opacity=".55" />
      <path d={`M${x - 66} 560V582M${x + 66} 560V582`} stroke={C.graphite} strokeWidth="5" />
      <path d={`M${x - 78} ${SEAT_Y + 8}H${x - 66}V600H${x - 78}ZM${x + 66} ${SEAT_Y + 8}H${x + 78}V600H${x + 66}Z`} fill={C.ink} strokeWidth="2" />
      <path d={`M${x - 80} ${SEAT_Y}H${x + 80}L${x + 88} ${SEAT_Y + 8}H${x - 88}Z`} fill={C.cobalt} />
      <path d={`M${x - 88} ${SEAT_Y + 8}H${x + 88}V${SEAT_Y + 18}H${x - 88}Z`} fill={C.raised} />
      <path d={`M${x - 88} ${SEAT_Y + 14}H${x + 88}V${SEAT_Y + 18}H${x - 88}Z`} fill="url(#ambient-hatch)" stroke="none" />
      <path d={`M${x - 30} ${SEAT_Y}L${x - 32} ${SEAT_Y + 8}M${x + 30} ${SEAT_Y}L${x + 32} ${SEAT_Y + 8}`} strokeWidth="1.6" />
    </g>
  );
}

function Cat() {
  return (
    <g transform={`translate(${BENCH_X + 42} ${SEAT_Y})`}>
      {/* asleep: a curled loaf with the tail wrapped round */}
      <g className={s.catAsleep}>
        <Pivot x={0} y={0} className={s.catBreathe}>
          <path d="M-22 0C-24 -14 -12 -21 2 -21C16 -21 25 -13 24 0Z" fill={C.ink} strokeWidth="2" />
          <path d="M-4 -18C6 -20 14 -17 19 -10" stroke={C.graphite} strokeWidth="1.6" />
        </Pivot>
        <path d="M-31 0C-33 -8 -30 -13 -26 -15L-26 -22L-20 -16H-15L-11 -22L-10 -14C-6 -11 -6 -4 -8 0Z" fill={C.ink} strokeWidth="2" />
        <path d="M-26 -8C-24 -6 -21 -6 -19 -8" stroke={C.raised} strokeWidth="1.4" />
        <path d="M22 -1C28 5 10 6 -8 2" stroke={C.ink} strokeWidth="5" />
        <path d="M18 2C12 4 4 4 -4 3" stroke={C.graphite} strokeWidth="1.2" />
      </g>
      {/* awake: sits up, stretches, flicks the tail */}
      <g className={s.catAwake}>
        <Pivot x={16} y={-2} className={s.catTail}>
          <path d="M14 -2C26 -2 31 -10 29 -20C28 -26 30 -31 35 -31" stroke={C.ink} strokeWidth="4.5" />
        </Pivot>
        <Pivot x={14} y={0} className={s.catStretch}>
          <path d="M-6 0C-12 -6 -13 -20 -7 -29C-3 -35 8 -35 12 -27C16 -19 18 -8 16 0Z" fill={C.ink} strokeWidth="2" />
          <path d="M-5 -14L-7 0M0 -14L-1 0" stroke={C.graphite} strokeWidth="1.4" />
          <path d="M-21 -36C-22 -42 -19 -46 -16 -47L-16 -55L-10 -48H-6L-1 -55L0 -46C3 -44 3 -40 2 -36C1 -31 -4 -29 -9 -29C-15 -29 -20 -31 -21 -36Z" fill={C.ink} strokeWidth="2" />
          <path d="M-18 -39C-16 -41 -13 -41 -12 -39C-13 -37 -16 -37 -18 -39Z" fill={C.wash} stroke="none" />
          <path d="M-15 -41V-37" stroke={C.ink} strokeWidth="1.2" />
          <path d="M-21 -35L-29 -36M-21 -33L-29 -31" stroke={C.graphite} strokeWidth="1" />
          <path d="M-15 -30C-11 -28 -5 -28 -1 -31" stroke={C.cobalt} strokeWidth="3" />
        </Pivot>
      </g>
    </g>
  );
}

/* ---------- the guard by the wall of eyes ---------- */

const ZED = "M0 0H6L0 7H6";

function Guard() {
  return (
    <g transform="translate(3556 610)">
      {/* stool */}
      <path d="M-15 -48L-21 0M19 -48L25 0M3 -48V-2" strokeWidth="3" />
      <path d="M-17 -22H22" strokeWidth="2" />
      <path d="M-20 -54H24V-47H-20Z" fill={C.raised} strokeWidth="2.4" />
      {/* legs: the far one first */}
      <g strokeWidth="2.2">
        <path d="M14 -64L-20 -64L-23 -52L12 -52Z" fill={C.graphite} />
        <path d="M-23 -58L-15 -58L-15 -6L-23 -6Z" fill={C.graphite} />
        <path d="M-25 -6H-13V0H-33C-33 -4 -29 -6 -25 -6Z" fill={C.ink} />
        <path d="M10 -60L-28 -60L-31 -48L8 -48Z" fill={C.graphite} />
        <path d="M-31 -54L-22 -54L-22 -6L-31 -6Z" fill={C.graphite} />
        <path d="M-33 -6H-20V0H-41C-41 -4 -37 -6 -33 -6Z" fill={C.ink} />
        <path d="M-26 -40V-16" stroke={C.ink} strokeWidth="1.2" />
      </g>
      {/* everything above the hips leans forward while he dozes */}
      <Pivot x={4} y={-60} className={s.guardLean}>
        <Pivot x={4} y={-60} className={s.guardBreathe}>
          <path d="M-10 -60L18 -60L20 -98C18 -108 8 -112 -2 -110C-12 -106 -16 -98 -14 -88Z" fill={C.deep} strokeWidth="2.4" />
          <path d="M-11 -63H18" strokeWidth="3.4" />
          <path d="M3 -63V-104" stroke={C.ink} strokeWidth="1.2" />
          <path d="M-9 -94L-3 -96L3 -94V-88C1 -85 -6 -85 -9 -88Z" fill={C.raised} strokeWidth="1.6" />
          <circle cx="-3" cy="-90" r="1.5" fill={C.cobalt} stroke="none" />
          <Pivot x={4} y={-108} className={s.guardHead}>
            <path d="M-2 -110V-104" strokeWidth="6" stroke={C.paper} />
            <path d="M-12 -114C-16 -122 -14 -132 -4 -134C6 -135 12 -128 11 -118C10 -112 4 -108 -2 -108C-8 -108 -11 -111 -12 -114Z" fill={C.paper} strokeWidth="2.2" />
            <path d="M-13 -122L-18 -117L-13 -116" fill={C.paper} strokeWidth="1.8" />
            <path d="M-16 -114C-12 -117 -7 -116 -4 -113C-8 -110 -13 -110 -16 -114Z" fill={C.ink} strokeWidth="1" />
            <path d="M3 -121C6 -123 8 -120 6 -116" strokeWidth="1.6" />
            <path className={s.dozeOnly} d="M-10 -122C-8 -120 -5 -120 -4 -122" strokeWidth="1.6" />
            <circle className={s.awakeOnly} cx="-7" cy="-122" r="1.8" fill={C.ink} stroke="none" />
            <Pivot x={-2} y={-130} className={s.guardCap}>
              <path d="M-14 -129C-12 -142 8 -144 12 -131Z" fill={C.ink} strokeWidth="2" />
              <path d="M-14 -130H12V-126H-14Z" fill={C.cobalt} strokeWidth="1.6" />
              <path d="M-14 -127L-25 -124L-14 -123Z" fill={C.ink} strokeWidth="1.6" />
              <circle cx="-4" cy="-136" r="1.6" fill={C.raised} stroke="none" />
            </Pivot>
          </Pivot>
          <Pivot x={4} y={-102} className={s.guardArm}>
            <path d="M0 -106C-6 -98 -12 -84 -18 -70L-11 -66C-5 -80 2 -92 9 -100Z" fill={C.deep} strokeWidth="2.2" />
            <circle cx="-16" cy="-66" r="4" fill={C.paper} strokeWidth="1.8" />
          </Pivot>
        </Pivot>
      </Pivot>
      <g className={s.zeds}>
        <g transform="translate(12 -140)">
          <path className={s.zed} d={ZED} strokeWidth="1.8" />
        </g>
        <g transform="translate(20 -152) scale(.8)">
          <path className={s.zed} d={ZED} strokeWidth="2.2" />
        </g>
        <g transform="translate(26 -164) scale(.65)">
          <path className={s.zed} d={ZED} strokeWidth="2.6" />
        </g>
      </g>
    </g>
  );
}

/* ---------- the child sketching the timeline ---------- */

function Child() {
  return (
    <g transform="translate(4700 612)">
      <path d="M-30 2H30L24 -3H-24Z" fill="url(#ambient-hatch)" stroke="none" opacity=".5" />
      {/* crayons */}
      <path d="M24 -1L38 -3M25 1L36 2" stroke={C.cobalt} strokeWidth="2.6" />
      <path d="M26 -4L37 -7" stroke={C.ink} strokeWidth="2.6" />
      {/* crossed legs */}
      <path d="M-22 -2C-24 -10 -12 -14 0 -12C12 -14 24 -10 22 -2C14 2 -14 2 -22 -2Z" fill={C.graphite} strokeWidth="2" />
      <path d="M-29 -1C-30 -6 -24 -8 -20 -4L-21 0Z" fill={C.ink} strokeWidth="1.6" />
      <path d="M0 -12C4 -8 8 -6 12 -6" strokeWidth="1.2" />
      {/* striped top */}
      <path d="M-7 -12C-10 -28 -6 -39 2 -41C10 -41 14 -30 12 -12Z" fill={C.raised} strokeWidth="2" />
      <path d="M-8 -20H12M-8 -27H13M-6 -34H12" stroke={C.cobalt} strokeWidth="2.2" />
      <Pivot x={2} y={-41} className={s.childLook}>
      <Pivot x={2} y={-41} className={s.childHead}>
        <circle cx="0" cy="-52" r="10.5" fill={C.paper} strokeWidth="2" />
        <path d="M12 -48C15 -58 8 -65 -1 -64C-9 -63 -13 -57 -11 -52C-6 -55 0 -57 4 -55L6 -46C9 -46 11 -47 12 -48Z" fill={C.ink} strokeWidth="1.6" />
        <circle cx="-6" cy="-51" r="1.4" fill={C.ink} stroke="none" />
        <path d="M-9 -46C-7 -45 -5 -45 -4 -46" strokeWidth="1.2" />
      </Pivot>
      </Pivot>
      {/* sketchbook propped on the knees */}
      <path d="M-26 -22L-6 -28L-3 -19L-23 -13Z" fill={C.raised} strokeWidth="2" />
      <path d="M-21 -18L-16 -21L-12 -19L-8 -22" stroke={C.cobalt} strokeWidth="1.2" />
      <Pivot x={4} y={-34} className={s.childArm}>
        <path d="M4 -34L-11 -24" strokeWidth="5" stroke={C.ink} />
        <path d="M4 -34L-11 -24" strokeWidth="2.4" stroke={C.raised} />
        <circle cx="-12" cy="-23" r="2.6" fill={C.paper} strokeWidth="1.4" />
        <path d="M-12 -23L-17 -30" stroke={C.deep} strokeWidth="2.2" />
      </Pivot>
    </g>
  );
}

function Ambient({ nearestId, walking }: AmbientProps) {
  return (
    <svg
      className={s.ambient}
      viewBox={`0 0 ${WORLD_WIDTH} ${WORLD_HEIGHT}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke={C.ink}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      data-near={nearestId ?? "none"}
      data-walking={walking}
    >
      <defs>
        <linearGradient id="ambient-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.raised} stopOpacity="1" />
          <stop offset="1" stopColor={C.raised} stopOpacity=".55" />
        </linearGradient>
        <pattern id="ambient-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0V5" stroke={C.ink} strokeWidth="1.3" />
        </pattern>
      </defs>
      <LivingLight nearestId={nearestId} />
      <Bench />
      <Cat />
      <Guard />
      <Child />
    </svg>
  );
}

export default memo(Ambient);
