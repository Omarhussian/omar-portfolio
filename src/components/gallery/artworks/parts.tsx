import type { ReactNode } from "react";

/** The whole palette. Artwork never reaches outside it. */
export const C = {
  paper: "#F2F0E8",
  raised: "#FAF9F4",
  deepPaper: "#E7E4DA",
  ink: "#171816",
  graphite: "#686860",
  rule: "#CBC8BC",
  cobalt: "#2457E6",
  deep: "#173FAA",
  wash: "#DDE5FA",
} as const;

export interface PieceProps {
  /** Unique prefix for pattern and clip ids. */
  p: string;
}

/** Integer hash to [0, 1): deterministic on every engine, unlike Math.sin tricks. */
export function noise(seed: number): number {
  let t = (seed + 0x6d2b79f5) | 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

/** Rounded so server and client markup always match. */
export function polar(cx: number, cy: number, r: number, deg: number): string {
  const a = (deg * Math.PI) / 180;
  return `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
}

/** `count` triangular rays around the origin, as one path. */
export function rays(count: number, inner: number, outer: number, spread: number): string {
  let d = "";
  for (let i = 0; i < count; i += 1) {
    const a = (360 / count) * i - 90;
    d += `M${polar(0, 0, inner, a - spread)}L${polar(0, 0, outer, a)}L${polar(0, 0, inner, a + spread)}Z`;
  }
  return d;
}

/** `count` radial lines around the origin, as one path. */
export function spokes(count: number, inner: number, outer: number): string {
  let d = "";
  for (let i = 0; i < count; i += 1) {
    const a = (360 / count) * i - 90;
    d += `M${polar(0, 0, inner, a)}L${polar(0, 0, outer, a)}`;
  }
  return d;
}

/** Halftones and hatches shared by every piece. */
export function ArtDefs({ p }: PieceProps) {
  return (
    <defs>
      <pattern id={`${p}-dot`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <circle cx="3" cy="3" r="1.25" fill={C.ink} stroke="none" />
      </pattern>
      <pattern id={`${p}-blue`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <circle cx="3.5" cy="3.5" r="1.7" fill={C.cobalt} stroke="none" />
      </pattern>
      <pattern id={`${p}-light`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <circle cx="3.5" cy="3.5" r="1.4" fill={C.wash} stroke="none" />
      </pattern>
      <pattern id={`${p}-hatch`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <path d="M0 0V5" stroke={C.ink} strokeWidth="1.4" />
      </pattern>
    </defs>
  );
}

interface FrameProps {
  x: number;
  y: number;
  w: number;
  h: number;
  /** Moulding thickness. */
  t: number;
  fill?: string;
  /** Mat colour seen before the picture covers it. */
  mat?: string;
  children?: ReactNode;
}

/** Mitred moulding with a hard comic shadow. */
export function Frame({ x, y, w, h, t, fill = C.raised, mat = C.paper, children }: FrameProps) {
  const ix = x + t;
  const iy = y + t;
  const iw = w - t * 2;
  const ih = h - t * 2;
  const line = fill === C.ink ? C.paper : C.ink;
  return (
    <g>
      <rect x={x + 6} y={y + 6} width={w} height={h} fill={C.ink} stroke="none" />
      <rect x={x} y={y} width={w} height={h} fill={fill} strokeWidth="3.5" />
      <path
        d={`M${x} ${y}L${ix} ${iy}M${x + w} ${y}L${ix + iw} ${iy}M${x} ${y + h}L${ix} ${iy + ih}M${x + w} ${y + h}L${ix + iw} ${iy + ih}`}
        stroke={line}
        strokeWidth="1.5"
      />
      <rect x={x + t / 2} y={y + t / 2} width={w - t} height={h - t} fill="none" stroke={line} strokeWidth="1.2" />
      <rect x={ix} y={iy} width={iw} height={ih} fill={mat} strokeWidth="0" />
      {children}
      <rect x={ix} y={iy} width={iw} height={ih} fill="none" strokeWidth="3" />
    </g>
  );
}

interface LetteringProps {
  x: number;
  y: number;
  size: number;
  children: string;
  fill?: string;
  spacing?: number;
}

export function Lettering({ x, y, size, children, fill = C.ink, spacing = 0.5 }: LetteringProps) {
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      fontFamily="var(--font-geist-mono), ui-monospace, monospace"
      fontWeight="700"
      fontSize={size}
      letterSpacing={spacing}
      fill={fill}
      stroke="none"
    >
      {children}
    </text>
  );
}
