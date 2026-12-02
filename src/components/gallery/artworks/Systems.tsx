import type { CSSProperties } from "react";
import s from "../art.module.css";
import { C, Frame, Lettering, spokes, type PieceProps } from "./parts";

export function UnfinishedSculpture({ p }: PieceProps) {
  return (
    <>
      {/* plinth */}
      <path d="M44 232H150V322H44Z" fill={C.raised} strokeWidth="3" />
      <path d="M150 232H184V322H150Z" fill={C.deepPaper} strokeWidth="3" />
      <path d="M150 232H184V322H150Z" fill={`url(#${p}-hatch)`} stroke="none" opacity=".75" />
      <path d="M56 246H138V308H56Z" fill="none" strokeWidth="1.5" />
      <path d="M32 214H158V232H32Z" fill={C.raised} strokeWidth="3" />
      <path d="M158 214H196V232H158Z" fill={C.deepPaper} strokeWidth="3" />
      <path d="M32 214L52 202H196V214Z" fill={C.paper} strokeWidth="3" />
      <path d="M34 322H156V338H34Z" fill={C.raised} strokeWidth="3" />
      <path d="M156 322H194V338H156Z" fill={C.graphite} strokeWidth="3" />
      <Lettering x={97} y={282} size={13} spacing={3}>VAULT</Lettering>
      {/* faceted body, seven planes */}
      <g strokeWidth="2.6">
        <path d="M124 22L70 64L58 138L92 208H148L186 148L176 66Z" fill={C.raised} />
        <path d="M124 22L70 64L112 88Z" fill={C.wash} />
        <path d="M124 22L112 88L176 66Z" fill={C.raised} />
        <path d="M176 66L112 88L132 150Z" fill={C.cobalt} />
        <path d="M176 66L132 150L186 148Z" fill={C.deep} />
        <path d="M186 148L132 150L148 208Z" fill={C.ink} />
        <path d="M132 150L148 208H92Z" fill={C.cobalt} />
        <path d="M112 88L132 150L92 208L58 138Z" fill={C.paper} />
        <path d="M70 64L112 88L58 138Z" fill={C.wash} />
      </g>
      <path d="M132 150L148 208H92Z" fill={`url(#${p}-light)`} stroke="none" />
      <path d="M176 66L132 150L186 148Z" fill={`url(#${p}-light)`} stroke="none" opacity=".5" />
      <path className={s.glint} d="M150 78L162 74L140 124L135 118Z" fill={C.raised} stroke="none" />
      {/* hidden under the sheet until it lifts */}
      <g transform="translate(100 124)">
        <g className={s.reveal}>
          <path className={s.twinkle} d="M0 -8L2 -2L8 0L2 2L0 8L-2 2L-8 0L-2 -2Z" fill={C.raised} strokeWidth="1.4" />
        </g>
      </g>
      {/* dust sheet, pinned at the crown */}
      <g transform="translate(112 24)">
        <g className={s.lift}>
        <g className={s.sway}>
          <path
            d="M14 -10C-4 -10 -34 18 -46 36C-58 54 -62 92 -72 126C-76 140 -66 146 -58 136C-54 152 -44 156 -38 142C-34 124 -30 116 -22 106C-18 120 -8 122 -4 106C-2 94 4 88 12 84C18 96 26 94 30 82C32 72 40 68 48 68C56 78 66 74 70 64C76 56 72 48 66 40C52 26 34 -6 14 -10Z"
            fill={C.paper}
            strokeWidth="3.2"
          />
          <path d="M-38 142C-36 116 -30 88 -20 64C-22 80 -24 96 -22 106C-30 116 -34 124 -38 142ZM-4 106C-4 84 0 66 4 50C6 64 8 76 12 84C4 88 -2 94 -4 106Z" fill={`url(#${p}-hatch)`} stroke="none" />
          <path d="M30 82C30 64 26 50 18 34C30 46 42 56 48 68C40 68 32 72 30 82ZM-58 136C-58 110 -52 84 -42 60C-42 88 -48 110 -58 136Z" fill={`url(#${p}-dot)`} stroke="none" />
          <path d="M-58 136C-56 108 -50 80 -38 54M-38 142C-36 112 -28 78 -14 50M-22 106C-22 80 -14 56 -2 36M-4 106C-4 80 0 60 4 44M12 84C6 66 4 54 6 36M30 82C30 62 24 44 14 26M48 68C42 50 32 36 22 24M8 -2C-8 6 -24 24 -32 38M16 0C28 12 40 26 50 38" fill="none" strokeWidth="1.9" strokeLinecap="round" />
        </g>
        </g>
      </g>
      {/* tag */}
      <g transform="translate(180 98)">
        <g className={s.rock}>
          <path d="M-6 -18C4 -8 -4 0 0 12" fill="none" strokeWidth="1.8" />
          <path d="M0 4L34 16V48H-34V16Z" fill={C.raised} strokeWidth="2.5" />
          <circle cy="13" r="2.8" fill={C.ink} stroke="none" />
          <Lettering x={0} y={29} size={9}>IN</Lettering>
          <Lettering x={0} y={41} size={8.4} spacing={0}>DEVELOPMENT</Lettering>
        </g>
      </g>
    </>
  );
}

const CELL_W = 88;
const CELL_H = 90;

function cell(col: number, row: number): string {
  return `translate(${12 + col * CELL_W} ${12 + row * CELL_H})`;
}

/** Where an eye rests while idle, and when it joins the wave. */
function gazeStyle(gx: number, gy: number, order: number): CSSProperties {
  return {
    "--gx": `${gx}px`,
    "--gy": `${gy}px`,
    "--gd": `${(order * 0.06).toFixed(2)}s`,
    "--wd": `${(0.7 + order * 0.13).toFixed(2)}s`,
  } as CSSProperties;
}

interface EyeProps extends PieceProps {
  col: number;
  row: number;
  /** Idle gaze offset. */
  gx: number;
  gy: number;
  tone: "light" | "wash" | "dark";
  lid?: boolean;
}

function Eye({ p, col, row, gx, gy, tone, lid = false }: EyeProps) {
  const style = gazeStyle(gx, gy, col + row);
  const bg = tone === "dark" ? C.ink : tone === "wash" ? C.wash : C.raised;
  return (
    <g transform={cell(col, row)}>
      <rect x="4" y="4" width="80" height="80" rx="7" fill={C.graphite} strokeWidth="2" />
      <rect x="9" y="9" width="70" height="64" rx="10" fill={bg} strokeWidth="2.4" />
      <path d="M9 52H79V63A10 10 0 0 1 69 73H19A10 10 0 0 1 9 63Z" fill={`url(#${p}-${tone === "dark" ? "light" : "dot"})`} stroke="none" opacity=".6" />
      <path d="M16 41C28 20 60 20 72 41C60 60 28 60 16 41Z" fill={C.raised} strokeWidth="2.6" stroke={C.ink} />
      <g transform="translate(44 40)">
        <g className={s.gaze} style={style}>
          <circle r="11.5" fill={tone === "dark" ? C.graphite : C.cobalt} strokeWidth="2.2" />
          <circle r="5" fill={C.ink} stroke="none" />
          <circle cx="3.5" cy="-4" r="2.2" fill={C.raised} stroke="none" />
        </g>
      </g>
      {lid ? (
        <path d="M16 41C28 20 60 20 72 41C58 33 30 33 16 41Z" fill={bg === C.ink ? C.graphite : bg} strokeWidth="2.4" />
      ) : (
        <path d="M20 29C32 17 56 17 68 29" fill="none" stroke={tone === "dark" ? C.paper : C.ink} strokeWidth="2" strokeLinecap="round" />
      )}
      <path className={s.wave} style={style} d="M16 41C28 20 60 20 72 41C60 60 28 60 16 41Z" fill={bg} stroke={tone === "dark" ? C.paper : C.ink} strokeWidth="2.4" />
      <path d="M14 78.5H40" stroke={C.ink} strokeWidth="2" />
      <circle cx="74" cy="78.5" r="2.4" fill={C.cobalt} strokeWidth="1" />
    </g>
  );
}

export function WallOfEyes({ p }: PieceProps) {
  return (
    <Frame x={2} y={2} w={372} h={290} t={10} fill={C.ink} mat={C.ink}>
      <Eye p={p} col={0} row={0} gx={-8} gy={1} tone="light" />
      <Eye p={p} col={0} row={1} gx={7} gy={3} tone="wash" lid />
      <Eye p={p} col={3} row={1} gx={-9} gy={2} tone="light" lid />
      <Eye p={p} col={1} row={2} gx={8} gy={-2} tone="dark" />
      <Eye p={p} col={2} row={2} gx={-6} gy={-3} tone="light" />
      <Eye p={p} col={3} row={2} gx={9} gy={1} tone="wash" />
      {/* the one that counts: a double-size monitor */}
      <g transform={cell(1, 0)}>
        <rect x="4" y="4" width="168" height="170" rx="9" fill={C.deepPaper} strokeWidth="2.5" />
        <rect x="12" y="12" width="152" height="144" rx="18" fill={C.cobalt} strokeWidth="3.2" />
        <path d="M12 100H164V138A18 18 0 0 1 146 156H30A18 18 0 0 1 12 138Z" fill={`url(#${p}-light)`} stroke="none" opacity=".6" />
        <path d="M22 86C48 40 128 40 154 86C128 126 48 126 22 86Z" fill={C.raised} strokeWidth="4" />
        <path d="M22 86C48 40 128 40 154 86C126 60 50 60 22 86Z" fill={`url(#${p}-dot)`} stroke="none" />
        <g transform="translate(88 85)">
          <g className={s.gaze} style={gazeStyle(-12, 3, 1)}>
            <circle r="31" fill={C.wash} strokeWidth="3.5" />
            <path d={spokes(28, 18, 29)} stroke={C.deep} strokeWidth="2" />
            <circle r="16" fill={C.ink} stroke="none" />
            <circle cx="9" cy="-11" r="6" fill={C.raised} stroke="none" />
            <circle cx="-8" cy="9" r="2.6" fill={C.raised} stroke="none" />
          </g>
        </g>
        <g className={s.wave} style={gazeStyle(0, 0, 2)}>
          <path d="M22 86C48 40 128 40 154 86C128 126 48 126 22 86Z" fill={C.wash} strokeWidth="4" />
          <path d="M30 88C58 104 118 104 146 88" fill="none" strokeWidth="3.4" strokeLinecap="round" />
        </g>
        <path d="M30 56C56 26 120 26 146 56M46 54L38 44M70 43L66 32M106 43L110 32M130 54L138 44" fill="none" strokeWidth="3.2" strokeLinecap="round" />
        <path className={s.reveal} d="M24 40V26H38M138 26H152V40M152 130V144H138M38 144H24V130" fill="none" stroke={C.raised} strokeWidth="3.5" />
        <path d="M20 166H72" strokeWidth="3" strokeDasharray="5 4" />
        <circle cx="152" cy="165.5" r="4" fill={C.cobalt} strokeWidth="1.6" />
      </g>
      {/* radar */}
      <g transform={cell(3, 0)}>
        <rect x="4" y="4" width="80" height="80" rx="7" fill={C.graphite} strokeWidth="2" />
        <rect x="9" y="9" width="70" height="64" rx="10" fill={C.deep} strokeWidth="2.4" />
        <g transform="translate(44 41)" fill="none" stroke={C.wash} strokeWidth="1.5">
          <circle r="27" />
          <circle r="18" />
          <circle r="9" />
          <path d="M-30 0H30M0 -30V30" />
          <path className={s.spin} style={{ animationDuration: "5s" }} d="M0 0L0 -27A27 27 0 0 1 19 -19Z" fill={C.raised} stroke="none" />
        </g>
        <circle cx="58" cy="50" r="3" fill={C.raised} stroke="none" />
        <circle cx="34" cy="30" r="2.2" fill={C.raised} stroke="none" />
      </g>
      {/* the trace: a small graph of linked people */}
      <g transform={cell(0, 2)}>
        <rect x="4" y="4" width="80" height="80" rx="7" fill={C.graphite} strokeWidth="2" />
        <rect x="9" y="9" width="70" height="64" rx="10" fill={C.raised} strokeWidth="2.4" />
        <path d="M24 26L46 40L66 24M46 40L30 60M46 40L64 58M24 26L30 60" strokeWidth="1.8" />
        <g fill={C.wash} strokeWidth="2">
          <circle cx="24" cy="26" r="5" />
          <circle cx="66" cy="24" r="5" />
          <circle cx="30" cy="60" r="5" />
          <circle cx="64" cy="58" r="5" />
        </g>
        <circle className={s.glint} cx="46" cy="40" r="8" fill={C.cobalt} strokeWidth="2" />
      </g>
    </Frame>
  );
}
