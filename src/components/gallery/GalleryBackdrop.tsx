import { useId, type ReactNode } from "react";
import { C, Lettering, noise } from "./artworks/parts";
import { EXHIBITS, WALL_BASE_Y, WORLD_HEIGHT, WORLD_WIDTH } from "./exhibits";
import type { Exhibit, ExhibitId } from "./types";

const CORNICE_Y = 34;
const RAIL_Y = 74;
const DADO_Y = 456;
const SKIRT_Y = 530;

/** Archways split the building into rooms; pilasters divide each room into bays. */
const ARCHES = [2520, 2990, 3622, 6600] as const;
const PILASTERS = [320, 828, 1455, 1990, 4098, 4770, 5270, 5730, 6210] as const;
const ARCH_HALF = 66;
/** The picture glimpsed through each arch. */
const FAR_CANVASES = [
  "M-7 385L14 340L24 358L32 346L43 366V385Z",
  "M18 318A26 26 0 1 0 18.1 318ZM18 332A12 12 0 1 1 17.9 332Z",
  "M-7 303H18V344H-7ZM18 344H43V385H18Z",
  "M4 385V340A14 14 0 0 1 32 340V385Z",
] as const;

const WALL_PIECES = EXHIBITS.filter((e) => e.y + e.height < DADO_Y);
const FLOOR_PIECES = EXHIBITS.filter((e) => e.y + e.height >= DADO_Y);
const HUNG = WALL_PIECES.filter((e) => e.id !== "aegean" && e.id !== "experience");

function usePrefix(name: string): string {
  return `${name}${useId().replace(/\W/g, "")}`;
}

interface LayerProps {
  children: ReactNode;
}

function Layer({ children }: LayerProps) {
  return (
    <svg
      viewBox={`0 0 ${WORLD_WIDTH} ${WORLD_HEIGHT}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke={C.ink}
      strokeWidth="3"
      strokeLinejoin="round"
      style={{ display: "block", width: "100%", height: "100%", pointerEvents: "none" }}
    >
      {children}
    </svg>
  );
}

/** Two lamps for wide pieces, one otherwise. */
function lampsFor(e: Exhibit): number[] {
  return e.width > 360 ? [e.x - e.width / 4, e.x + e.width / 4] : [e.x];
}

export interface SpotCone {
  id: ExhibitId;
  /** Lamp centre. */
  x: number;
  /** Half width of the pool where the cone lands. */
  half: number;
  bottom: number;
  floor: boolean;
}

/** Every lamp's cone, shared with the ambient layer that brightens the nearest. */
export const SPOT_CONES: SpotCone[] = EXHIBITS.flatMap((e) => {
  const lamps = lampsFor(e);
  const half = e.width / lamps.length / 2 + 34;
  const floor = e.y + e.height >= DADO_Y;
  const bottom = floor ? SKIRT_Y : e.y + e.height + 34;
  return lamps.map((x) => ({ id: e.id, x, half, bottom, floor }));
});

export function conePath({ x, half, bottom }: SpotCone): string {
  return `M${x - 12} 60H${x + 12}L${x + half} ${bottom}Q${x} ${bottom + 20} ${x - half} ${bottom}Z`;
}

/**
 * A long horizontal rule with a faint hand-inked wobble. Deterministic, so the
 * server and client draw the same line.
 */
function wobble(y: number, amp = 1.1, step = 140): string {
  let d = `M0 ${y}`;
  for (let x = step, i = 1; x <= WORLD_WIDTH + step; x += step, i += 1) {
    const dy = (noise(i * 977 + y) * 2 - 1) * amp;
    d += `Q${(x - step / 2).toFixed(0)} ${(y + dy).toFixed(2)} ${Math.min(x, WORLD_WIDTH + step)} ${y}`;
  }
  return d;
}

const BASE_LINE = wobble(WALL_BASE_Y, 1.3);

function Spotlights() {
  return (
    <g>
      {SPOT_CONES.map((cone) => {
        const { x, half, bottom, floor } = cone;
        return (
          <g key={`${cone.id}-${x}`}>
            <path d={conePath(cone)} fill={C.raised} stroke="none" opacity={floor ? 0.55 : 0.8} />
            <path d={`M${x + half} ${bottom}L${x + 12} 60M${x - half} ${bottom}L${x - 12} 60`} stroke={C.rule} strokeWidth="1.5" strokeDasharray="2 8" />
            <path d={`M${x} 36V46`} strokeWidth="4" />
            <path d={`M${x - 9} 44H${x + 9}L${x + 14} 62H${x - 14}Z`} fill={C.ink} strokeWidth="2" />
            <path d={`M${x - 14} 62H${x + 14}L${x + 10} 67H${x - 10}Z`} fill={C.wash} strokeWidth="2" />
          </g>
        );
      })}
    </g>
  );
}

/** Hatched cast shadows under the hung pieces, drawn on the wall behind them. */
function CastShadows({ p }: { p: string }) {
  const d = WALL_PIECES.filter((e) => e.id !== "experience").map((e) => {
    const l = e.x - e.width / 2;
    const r = e.x + e.width / 2;
    const b = e.y + e.height - 2;
    return `M${l + 10} ${b}H${r + 8}L${r - 8} ${b + 13}H${l + 26}Z`;
  }).join("");
  return <path d={d} fill={`url(#${p}-hatch)`} stroke="none" opacity=".32" />;
}

function Pilaster({ x, p }: { x: number; p: string }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d={`M-20 ${RAIL_Y + 24}H20V${SKIRT_Y - 8}H-20Z`} fill={C.raised} strokeWidth="2.6" />
      <path d={`M10 ${RAIL_Y + 24}H20V${SKIRT_Y - 8}H10Z`} fill={`url(#${p}-dot)`} stroke="none" />
      <path d={`M-10 ${RAIL_Y + 36}V${SKIRT_Y - 20}M-3 ${RAIL_Y + 36}V${SKIRT_Y - 20}M4 ${RAIL_Y + 36}V${SKIRT_Y - 20}`} stroke={C.graphite} strokeWidth="1.5" />
      <path d={`M-28 ${CORNICE_Y}H28L26 ${RAIL_Y - 8}H-26ZM-26 ${RAIL_Y - 8}H26L22 ${RAIL_Y + 12}H-22ZM-22 ${RAIL_Y + 12}H22V${RAIL_Y + 24}H-22Z`} fill={C.paper} strokeWidth="2.6" />
      <path d={`M-9 ${RAIL_Y - 20}L0 ${RAIL_Y - 29}L9 ${RAIL_Y - 20}L0 ${RAIL_Y - 11}Z`} fill={C.cobalt} strokeWidth="2" />
      <path d={`M-24 ${SKIRT_Y - 8}H24L28 ${SKIRT_Y + 6}V${WALL_BASE_Y}H-28V${SKIRT_Y + 6}Z`} fill={C.paper} strokeWidth="2.6" />
    </g>
  );
}

/** A glimpse into a further room: receding jamb, floor and a tiny far canvas. */
function Archway({ x, p, index }: { x: number; p: string; index: number }) {
  const h = ARCH_HALF;
  const spring = 220;
  return (
    <g transform={`translate(${x} 0)`}>
      <path d={`M${-h - 18} ${WALL_BASE_Y}V${spring}A${h + 18} ${h + 18} 0 0 1 ${h + 18} ${spring}V${WALL_BASE_Y}Z`} fill={C.raised} strokeWidth="3" />
      <path d={`M${-h} ${WALL_BASE_Y}V${spring}A${h} ${h} 0 0 1 ${h} ${spring}V${WALL_BASE_Y}Z`} fill={C.wash} strokeWidth="3" />
      {/* far room */}
      <path d={`M${-h} 470H${h}V${WALL_BASE_Y}H${-h}Z`} fill={C.deepPaper} strokeWidth="2" />
      <path d="M-18 470L-40 560M-4 470L-10 560M10 470L20 560M24 470L50 560" stroke={C.graphite} strokeWidth="1.4" />
      <path d="M-14 296H50V392H-14Z" fill={C.raised} strokeWidth="2.6" />
      <path d="M-7 303H43V385H-7Z" fill={C.paper} strokeWidth="1.5" />
      <path d={FAR_CANVASES[index % FAR_CANVASES.length]} fill={C.cobalt} strokeWidth="1.6" />
      <path d={`M${-h} 446H${h}`} strokeWidth="1.6" />
      {/* jamb in shade */}
      <path d={`M${-h} ${WALL_BASE_Y}V${spring}A${h} ${h} 0 0 1 0 ${spring - h}A${h - 4} ${h} 0 0 0 ${-h + 24} ${spring + 8}V522Z`} fill={C.deepPaper} strokeWidth="2.4" />
      <path d={`M${-h} ${WALL_BASE_Y}V${spring}A${h} ${h} 0 0 1 0 ${spring - h}A${h - 4} ${h} 0 0 0 ${-h + 24} ${spring + 8}V522Z`} fill={`url(#${p}-hatch)`} stroke="none" opacity=".55" />
      {/* voussoirs and imposts */}
      <path d="M-74 178L-57 187M-48 148L-37 162M48 148L37 162M74 178L57 187" strokeWidth="2" />
      <path d={`M-10 ${spring - h - 24}H10L7 ${spring - h + 8}H-7Z`} fill={C.cobalt} strokeWidth="2.6" />
      <path d={`M${-h - 24} ${spring - 2}H${-h + 4}V${spring + 14}H${-h - 24}ZM${h - 4} ${spring - 2}H${h + 24}V${spring + 14}H${h - 4}Z`} fill={C.paper} strokeWidth="2.4" />
      <path d={`M${-h - 24} ${SKIRT_Y - 6}H${-h}V${WALL_BASE_Y}H${-h - 24}ZM${h} ${SKIRT_Y - 6}H${h + 24}V${WALL_BASE_Y}H${h}Z`} fill={C.paper} strokeWidth="2.4" />
    </g>
  );
}

function Entrance({ p }: { p: string }) {
  return (
    <g>
      {/* surround and pediment */}
      <path d="M104 560V176H276V560Z" fill={C.raised} strokeWidth="3" />
      <path d="M92 176H288V152H92Z" fill={C.paper} strokeWidth="3" />
      <path d="M92 152L190 100L288 152Z" fill={C.raised} strokeWidth="3" />
      <path d="M118 146L190 110L262 146Z" fill={`url(#${p}-blue)`} strokeWidth="1.8" />
      <Lettering x={190} y={170} size={15} spacing={5}>ENTRANCE</Lettering>
      {/* daylight */}
      <path d="M124 560V190H256V560Z" fill={C.wash} strokeWidth="3" />
      <path d="M124 190H256V318L124 384Z" fill={C.cobalt} stroke="none" />
      <path d="M124 290H256V318L124 384Z" fill={`url(#${p}-light)`} stroke="none" />
      <circle cx="214" cy="248" r="24" fill={C.raised} strokeWidth="2.5" />
      <path d="M140 452V410H154V388H172V420H188V398H206V380H222V412H240V452Z" fill={C.deep} strokeWidth="2" />
      <path d="M124 452H256V560H124Z" fill={C.paper} strokeWidth="2.4" />
      <path d="M176 452L150 560M204 452L230 560M166 488H214M158 520H222" strokeWidth="1.6" stroke={C.graphite} />
      {/* leaves folded back */}
      <path d="M124 190L152 206V548L124 560ZM256 190L228 206V548L256 560Z" fill={C.deepPaper} strokeWidth="3" />
      <path d="M130 212L146 220V352L130 354ZM130 374L146 372V530L130 538ZM250 212L234 220V352L250 354ZM250 374L234 372V530L250 538Z" fill={C.raised} strokeWidth="1.8" />
      <path d="M130 374L146 372V530L130 538ZM250 374L234 372V530L250 538Z" fill={`url(#${p}-hatch)`} stroke="none" opacity=".6" />
      <circle cx="147" cy="363" r="3.6" fill={C.cobalt} strokeWidth="1.8" />
      <circle cx="233" cy="363" r="3.6" fill={C.cobalt} strokeWidth="1.8" />
    </g>
  );
}

/** Small studies over the floor pieces so the last rooms keep a hang line. */
function Studies({ p }: { p: string }) {
  return (
    <g strokeWidth="2.4">
      {/* sketches taped above the workbench */}
      <g transform="translate(5020 154) scale(.78) translate(-5020 -154)">
      <g fill={C.raised}>
        <path d="M4892 168L4964 162L4970 254L4898 260Z" />
        <path d="M4988 178H5078V250H4988Z" />
        <path d="M5098 166L5160 172L5154 262L5092 256Z" />
      </g>
      <path d="M4908 240L4932 190L4956 238ZM5000 238C5012 190 5040 200 5066 190M5000 238H5066M5108 188L5142 190M5107 202L5140 204M5106 216L5128 218" fill="none" strokeWidth="2" />
      <circle cx="5123" cy="240" r="8" fill={`url(#${p}-blue)`} strokeWidth="1.8" />
      <path d="M4916 156L4942 154L4943 166L4917 168ZM5022 172H5046V184H5022ZM5118 161L5140 163L5139 174L5117 172Z" fill={C.wash} strokeWidth="1.5" />
      </g>
      {/* book shelf above the reading bench */}
      <g transform="translate(0 -32)">
      <path d="M5390 252H5610V264H5390Z" fill={C.raised} />
      <path d="M5404 264V284L5420 264ZM5596 264V284L5580 264Z" fill={C.ink} strokeWidth="1.5" />
      <path d="M5402 196H5420V252H5402ZM5442 190H5456V252H5442ZM5500 198H5520V252H5500ZM5566 200H5582V252H5566Z" fill={C.cobalt} strokeWidth="2.2" />
      <path d="M5420 206H5442V252H5420ZM5456 202H5476V252H5456ZM5520 188H5534V252H5520Z" fill={C.raised} strokeWidth="2.2" />
      <path d="M5476 210H5500V252H5476ZM5582 212H5600V252H5582Z" fill={C.ink} strokeWidth="2.2" />
      <path d="M5540 250L5550 204L5564 207L5554 252Z" fill={C.wash} strokeWidth="2.2" />
      </g>
      {/* empty frames waiting above the commissions desk */}
      <g transform="translate(5960 135) scale(.75) translate(-5960 -135)">
      <path d="M5844 150H5924V250H5844ZM5944 130H6076V250H5944Z" fill={C.raised} />
      <path d="M5854 160H5914V240H5854ZM5956 142H6064V238H5956Z" fill={C.paper} strokeWidth="1.8" />
      <path d="M5854 240L5914 160V240ZM5956 238L6064 142V238Z" fill={`url(#${p}-dot)`} stroke="none" opacity=".4" />
      </g>
    </g>
  );
}

export function WallLayer() {
  const p = usePrefix("wall");
  return (
    <Layer>
      <defs>
        <pattern id={`${p}-dot`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <circle cx="3.5" cy="3.5" r="1.2" fill={C.graphite} stroke="none" />
        </pattern>
        <pattern id={`${p}-blue`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <circle cx="4" cy="4" r="1.9" fill={C.cobalt} stroke="none" />
        </pattern>
        <pattern id={`${p}-light`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <circle cx="4" cy="4" r="1.8" fill={C.wash} stroke="none" />
        </pattern>
        <pattern id={`${p}-hatch`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0V6" stroke={C.ink} strokeWidth="1.4" />
        </pattern>
        <pattern id={`${p}-paper`} width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="5" r="1" fill={C.rule} stroke="none" />
          <circle cx="16" cy="16" r="1" fill={C.rule} stroke="none" />
        </pattern>
        <pattern id={`${p}-dentil`} width="24" height="10" y="18" patternUnits="userSpaceOnUse">
          <path d="M4 0H18V9H4Z" fill={C.deepPaper} stroke={C.ink} strokeWidth="1.8" />
        </pattern>
        <pattern id={`${p}-panel`} width="134" height="74" y={DADO_Y} patternUnits="userSpaceOnUse">
          <path d="M14 18H120V62H14Z" fill={C.paper} stroke={C.graphite} strokeWidth="1.8" />
          <path d="M20 56V24H114" stroke={C.rule} strokeWidth="1.6" />
        </pattern>
      </defs>

      {/* wall, with a deeper tone for the middle rooms */}
      <rect width={WORLD_WIDTH} height={WALL_BASE_Y} fill={C.paper} stroke="none" />
      <rect x={ARCHES[0]} width={ARCHES[2] - ARCHES[0]} height={WALL_BASE_Y} fill={C.deepPaper} stroke="none" />
      <rect x="4770" width={WORLD_WIDTH - 4770} height={WALL_BASE_Y} fill={C.wash} opacity=".5" stroke="none" />
      <rect x="830" y={RAIL_Y} width={WORLD_WIDTH - 830} height={DADO_Y - RAIL_Y} fill={`url(#${p}-paper)`} stroke="none" />

      <Spotlights />
      <CastShadows p={p} />
      <Studies p={p} />

      {/* picture rail and hanging wires */}
      <path d={`M0 ${RAIL_Y}H${WORLD_WIDTH}`} strokeWidth="5" stroke={C.ink} />
      <path d={`M0 ${RAIL_Y}H${WORLD_WIDTH}`} strokeWidth="1.6" stroke={C.raised} />
      <path
        d={HUNG.map((e) => `M${e.x - Math.min(60, e.width / 4)} ${e.y + 4}L${e.x} ${RAIL_Y}L${e.x + Math.min(60, e.width / 4)} ${e.y + 4}`).join("")}
        strokeWidth="1.8"
      />
      <path d="M4260 154V74M4440 154V74M4620 154V74" strokeWidth="1.8" />

      {/* cornice */}
      <path d={`M0 0H${WORLD_WIDTH}V${CORNICE_Y}H0Z`} fill={C.raised} stroke="none" />
      <path d={`M0 18H${WORLD_WIDTH}V28H0Z`} fill={`url(#${p}-dentil)`} stroke="none" />
      <path d={`M0 10H${WORLD_WIDTH}`} strokeWidth="1.6" />
      <path d={`M0 17H${WORLD_WIDTH}`} strokeWidth="2.4" />
      <path d={wobble(CORNICE_Y, 0.9, 180)} strokeWidth="3.4" />

      {/* dado */}
      <path d={`M0 ${DADO_Y}H${WORLD_WIDTH}V${SKIRT_Y}H0Z`} fill={C.deepPaper} stroke="none" />
      <path d={`M0 ${DADO_Y}H${WORLD_WIDTH}V${SKIRT_Y}H0Z`} fill={`url(#${p}-panel)`} stroke="none" />
      <path d={`M0 ${DADO_Y - 10}H${WORLD_WIDTH}V${DADO_Y + 4}H0Z`} fill={C.raised} strokeWidth="2.4" />

      {/* skirting */}
      <path d={`M0 ${SKIRT_Y}H${WORLD_WIDTH}V${WALL_BASE_Y}H0Z`} fill={C.raised} strokeWidth="2.4" />
      <path d={wobble(SKIRT_Y + 8, 0.8, 110)} strokeWidth="1.5" />

      {PILASTERS.map((x) => (
        <Pilaster key={x} x={x} p={p} />
      ))}
      {ARCHES.map((x, i) => (
        <Archway key={x} x={x} p={p} index={i} />
      ))}
      <Entrance p={p} />
      <path d={BASE_LINE} strokeWidth="4" />
    </Layer>
  );
}

/** Chevron rows grow towards the viewer, which is what suggests depth. */
const ROWS = [
  { y: 560, h: 14 },
  { y: 574, h: 20 },
  { y: 594, h: 28 },
  { y: 622, h: 40 },
  { y: 662, h: 58 },
] as const;

export function FloorLayer() {
  const p = usePrefix("floor");
  return (
    <Layer>
      <defs>
        {ROWS.map((row, i) => {
          const lean = i % 2 ? -1 : 1;
          const w = 96;
          const x0 = lean > 0 ? 0 : w;
          const x1 = lean > 0 ? w : 0;
          return (
            <pattern key={row.y} id={`${p}-r${i}`} y={row.y} width={w} height={row.h} patternUnits="userSpaceOnUse">
              <path d={`M${x0} ${row.h}L${(x0 + x1) / 2} 0H${x1}L${(x0 + x1) / 2} ${row.h}Z`} fill={C.deepPaper} stroke="none" />
              <path d={`M${x0} ${row.h}L${(x0 + x1) / 2} 0M${(x0 + x1) / 2} ${row.h}L${x1} 0`} stroke={C.graphite} strokeWidth={1 + i * 0.25} opacity=".55" />
            </pattern>
          );
        })}
        <pattern id={`${p}-dot`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <circle cx="3.5" cy="3.5" r="1.6" fill={C.ink} stroke="none" />
        </pattern>
      </defs>
      <path d={`M0 ${WALL_BASE_Y}H${WORLD_WIDTH}V${WORLD_HEIGHT}H0Z`} fill={C.paper} stroke="none" />
      {ROWS.map((row, i) => (
        <g key={row.y}>
          <rect y={row.y} width={WORLD_WIDTH} height={row.h} fill={`url(#${p}-r${i})`} stroke="none" />
          <path d={`M0 ${row.y}H${WORLD_WIDTH}`} stroke={C.graphite} strokeWidth={1 + i * 0.3} opacity=".7" />
        </g>
      ))}
      {/* shade where wall meets floor, then pools of light */}
      <path d={`M0 ${WALL_BASE_Y}H${WORLD_WIDTH}V568H0Z`} fill={`url(#${p}-dot)`} stroke="none" />
      <path d="M124 562H256L316 720H60Z" fill={C.raised} stroke="none" opacity=".6" />
      {WALL_PIECES.map((e) => (
        <ellipse key={e.id} cx={e.x} cy="612" rx={e.width / 2 + 10} ry="32" fill={C.raised} stroke="none" opacity=".55" />
      ))}
      {FLOOR_PIECES.map((e) => (
        <g key={e.id}>
          <ellipse cx={e.x} cy="612" rx={e.width / 2 + 46} ry="38" fill={C.raised} stroke="none" opacity=".55" />
          <ellipse cx={e.x + 10} cy="608" rx={e.width / 2} ry="13" fill={`url(#${p}-dot)`} stroke="none" />
        </g>
      ))}
      <path d={BASE_LINE} strokeWidth="4" />
    </Layer>
  );
}

function Stanchions({ x, spans }: { x: number; spans: number }) {
  const step = 170;
  const posts = Array.from({ length: spans + 1 }, (_, i) => x + i * step);
  const ropes = posts.slice(0, -1).map((px) => `M${px} 630C${px + 46} 672 ${px + step - 46} 672 ${px + step} 630`).join("");
  return (
    <g>
      <path d={ropes} strokeWidth="10" />
      <path d={ropes} stroke={C.cobalt} strokeWidth="5" />
      {posts.map((px) => (
        <g key={px}>
          <path d={`M${px - 22} 712C${px - 22} 702 ${px + 22} 702 ${px + 22} 712Z`} fill={C.ink} />
          <path d={`M${px - 4} 706V626H${px + 4}V706Z`} fill={C.raised} strokeWidth="2.8" />
          <circle cx={px} cy="618" r="8" fill={C.deepPaper} strokeWidth="2.8" />
        </g>
      ))}
    </g>
  );
}

function Plant({ x, p }: { x: number; p: string }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path
        d="M0 672C-10 644 -32 634 -50 640C-42 656 -24 668 0 674C-18 640 -20 620 -8 606C6 620 8 644 2 672C12 640 30 624 50 628C44 648 26 664 2 674Z"
        fill={C.cobalt}
        strokeWidth="3"
      />
      <path d="M0 672C-6 650 -8 630 -7 614M-2 672C-16 656 -30 648 -42 644M4 672C14 654 28 642 42 634" strokeWidth="1.6" stroke={C.wash} />
      <path d="M-30 668H30L22 716H-22Z" fill={C.raised} strokeWidth="3.2" />
      <path d="M8 668H30L22 716H4Z" fill={`url(#${p}-hatch)`} stroke="none" />
      <path d="M-34 662H34V674H-34Z" fill={C.deepPaper} strokeWidth="3" />
    </g>
  );
}

export function ForegroundLayer() {
  const p = usePrefix("fore");
  return (
    <Layer>
      <defs>
        <pattern id={`${p}-hatch`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0V6" stroke={C.ink} strokeWidth="1.5" />
        </pattern>
      </defs>
      <Stanchions x={950} spans={2} />
      <Stanchions x={3215} spans={1} />
      <Plant x={2520} p={p} />
      <Plant x={4098} p={p} />
      <Plant x={5730} p={p} />
      <Plant x={6640} p={p} />
    </Layer>
  );
}
