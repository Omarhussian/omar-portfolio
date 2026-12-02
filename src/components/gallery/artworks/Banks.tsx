import s from "../art.module.css";
import { C, Frame, Lettering, polar, rays, spokes, type PieceProps } from "./parts";

const cardinalBolts = [45, 135, 225, 315];

function Plaque({ x, y, children }: { x: number; y: number; children: string }) {
  return (
    <g>
      <path d={`M${x - 20} ${y - 8}H${x + 20}L${x + 25} ${y}L${x + 20} ${y + 8}H${x - 20}L${x - 25} ${y}Z`} fill={C.raised} strokeWidth="2" />
      <Lettering x={x} y={y + 4} size={11} spacing={1}>{children}</Lettering>
    </g>
  );
}

/** A four-point sparkle that shows through a door left ajar. */
function Glint({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={s.reveal}>
        <path className={s.twinkle} d="M0 -9L2 -2L9 0L2 2L0 9L-2 2L-9 0L-2 -2Z" fill={C.raised} stroke="none" />
      </g>
    </g>
  );
}

/** Left wing: the ship's-wheel door set in blockwork. */
function WheelDoor({ p }: PieceProps) {
  return (
    <Frame x={2} y={20} w={144} h={260} t={10} mat={C.wash}>
      <path
        d="M12 58H136M12 86H136M12 114H136M12 142H136M12 170H136M12 198H136M44 30V58M98 30V58M28 58V86M122 58V86M44 86V114M104 86V114M24 114V142M124 114V142M44 170V198M104 170V198M28 198V224M122 198V224"
        stroke={C.deep}
        strokeWidth="1.2"
      />
      <path d="M12 30H136V224H112A66 66 0 0 0 136 150V70A66 66 0 0 0 74 76Z" fill={`url(#${p}-blue)`} stroke="none" opacity=".45" />
      {/* hinge */}
      <path d="M12 112H26V128H12ZM12 158H26V174H12Z" fill={C.ink} strokeWidth="1" />
      <path d="M18 106V180" strokeWidth="5" />
      {/* frame ring and locking bars */}
      {cardinalBolts.map((a) => (
        <path key={a} d={`M${polar(74, 142, 48, a)}L${polar(74, 142, 61, a)}`} strokeWidth="11" strokeLinecap="butt" />
      ))}
      {cardinalBolts.map((a) => (
        <path key={a} d={`M${polar(74, 142, 48, a)}L${polar(74, 142, 58.5, a)}`} stroke={C.raised} strokeWidth="6" strokeLinecap="butt" />
      ))}
      <circle cx="74" cy="142" r="54" fill={C.deepPaper} strokeWidth="3.5" />
      {/* the vault behind the door, seen only when it swings ajar */}
      <circle cx="74" cy="142" r="47" fill={C.ink} stroke="none" />
      <path d="M112 120A44 44 0 0 1 112 164" fill="none" stroke={C.cobalt} strokeWidth="5" />
      <Glint x={116} y={134} />
      <g className={s.ajarL}>
      <circle cx="74" cy="142" r="48.5" fill="none" strokeWidth="4.6" strokeLinecap="round" strokeDasharray="0 15.24" />
      <circle cx="74" cy="142" r="42.5" fill={C.raised} strokeWidth="2.5" />
      <path d="M44 172A42.5 42.5 0 0 0 116 136A50 50 0 0 1 44 172Z" fill={`url(#${p}-dot)`} stroke="none" />
      <circle cx="74" cy="142" r="35" fill="none" strokeWidth="1.3" strokeDasharray="10 3" />
      <g transform="translate(74 142)">
        <g className={s.spin}>
          <path d={spokes(6, 4, 32)} strokeWidth="6.5" strokeLinecap="round" />
          <path d={spokes(6, 4, 31)} stroke={C.cobalt} strokeWidth="2.6" strokeLinecap="round" />
          <circle r="21" fill="none" strokeWidth="8" />
          <circle r="21" fill="none" stroke={C.cobalt} strokeWidth="4" />
          <circle r="33" fill="none" strokeWidth="8" strokeLinecap="round" strokeDasharray="0 34.56" transform="rotate(-90)" />
          <circle r="8" fill={C.raised} strokeWidth="2.5" />
          <circle r="2.4" fill={C.ink} stroke="none" />
        </g>
      </g>
      </g>
      {/* threshold, coins */}
      <path d="M12 224H136V270H12Z" fill={C.raised} strokeWidth="2.5" />
      <path d="M12 238H136" strokeWidth="1.5" />
      <path d="M12 224H136V231H12Z" fill={`url(#${p}-hatch)`} stroke="none" />
      <g fill={C.paper} strokeWidth="1.8">
        <path d="M26 246V260A11 4 0 0 0 48 260V246Z" />
        <path d="M26 251A11 4 0 0 0 48 251M26 256A11 4 0 0 0 48 256" fill="none" strokeWidth="1.3" />
        <ellipse cx="37" cy="246" rx="11" ry="4" fill={C.cobalt} />
        <path d="M50 254V262A10 4 0 0 0 70 262V254Z" />
        <ellipse cx="60" cy="254" rx="10" ry="4" fill={C.wash} />
        <path d="M86 264L91 252H113L118 264ZM97 252L101 242H121L125 252" fill={C.deepPaper} />
        <path d="M113 252H125L130 264H118" fill={C.deepPaper} />
      </g>
      <Plaque x={74} y={58}>I</Plaque>
    </Frame>
  );
}

/** Centre: a temple pylon whose door is locked by a sun disc. */
function SunDoor({ p }: PieceProps) {
  const feather = "M0 0C14 -10 34 -13 58 -9L54 -4C36 -5 24 -3 14 1L51 -1L46 4C32 4 22 5 12 6L40 7L34 11C22 11 10 10 0 8Z";
  return (
    <Frame x={154} y={2} w={166} h={290} t={11} fill={C.cobalt} mat={C.deep}>
      <rect x="165" y="13" width="144" height="268" fill={C.cobalt} stroke="none" />
      <path d="M165 13H309V150L165 230Z" fill={`url(#${p}-light)`} stroke="none" opacity=".55" />
      {/* winged sun */}
      <g transform="translate(237 44)" fill={C.raised} strokeWidth="2">
        <path d={feather} transform="translate(8 0)" />
        <path d={feather} transform="scale(-1 1) translate(8 0)" />
        <circle r="13" fill={C.ink} />
        <circle r="8" fill={C.wash} strokeWidth="1.5" />
      </g>
      {/* pylon */}
      <path d="M171 94L303 94L309 256H165Z" fill={C.raised} />
      <path d="M176 94C176 84 172 80 168 74H306C302 80 298 84 298 94Z" fill={C.paper} strokeWidth="2.5" />
      <path d="M178 84H296" strokeWidth="13" stroke={C.cobalt} strokeDasharray="5 5" strokeLinecap="butt" />
      <path d="M173 94H301" strokeWidth="5" />
      {/* jamb reliefs, abstract marks only */}
      <g strokeWidth="1.7" fill="none">
        <path d="M173 124h14M172 160h15M171 198h17M170 234h18M287 124h14M287 160h15M286 198h17M286 234h18" />
        <circle cx="180" cy="112" r="5" fill={C.cobalt} />
        <circle cx="294" cy="112" r="5" fill={C.cobalt} />
        <path d="M173 137l4-5 4 5 4-5 3 5M173 146l4-5 4 5 4-5 3 5M287 137l4-5 4 5 4-5 3 5M287 146l4-5 4 5 4-5 3 5" />
        <path d="M173 190l7-18 7 18zM287 190l7-18 7 18z" fill={C.ink} />
        <path d="M180 226v-12M174 208q6 12 12 0M294 226v-12M288 208q6 12 12 0" />
        <circle cx="180" cy="207" r="2.5" fill={C.ink} />
        <circle cx="294" cy="207" r="2.5" fill={C.ink} />
      </g>
      {/* recess and leaves */}
      <path d="M192 104H282V256H192Z" fill={C.ink} />
      <path d="M198 110H276V256H198Z" fill={C.wash} strokeWidth="2" />
      <path d="M237 110V256" strokeWidth="3" />
      <path d="M198 120H276" stroke={C.deep} strokeWidth="7" strokeDasharray="6.5 6.5" strokeLinecap="butt" />
      <path d="M198 128H276M198 116H276" strokeWidth="1.5" />
      <path d="M198 256V246H206V238H214V230H222V222H230V214H244V222H252V230H260V238H268V246H276V256Z" fill={C.raised} strokeWidth="2" />
      <path d="M212 256V249H220V241H228V233H246V241H254V249H262V256Z" fill={C.cobalt} strokeWidth="1.8" />
      <path d="M237 214V256" strokeWidth="2.5" />
      {/* sun-disc dial */}
      <g transform="translate(237 176)">
        <circle r="43" fill={C.ink} />
        <circle r="39.5" fill={C.raised} stroke="none" />
        <path d="M-39 6A39.5 39.5 0 0 0 39 6A46 46 0 0 1 -39 6Z" fill={`url(#${p}-dot)`} stroke="none" />
        <g className={s.spin}>
          <path d={rays(16, 25, 38, 8)} fill={C.cobalt} strokeWidth="1.5" />
        </g>
        <circle r="24" fill={C.paper} strokeWidth="2.5" />
        <g className={s.spinBack}>
          <circle r="20" fill="none" strokeWidth="5" strokeDasharray="2.1 3.14" />
          <path d={rays(8, 9, 16.5, 18)} fill={C.deep} strokeWidth="1.2" />
        </g>
        <circle r="8.5" fill={C.raised} strokeWidth="2.2" />
        <circle r="3.6" fill={C.ink} stroke="none" />
      </g>
      {/* steps */}
      <path d="M165 256H309V281H165Z" fill={C.deepPaper} strokeWidth="2.5" />
      <path d="M189 256L181 264V264H293L285 256M181 264L173 272H301L293 264M173 272V281M301 272V281M181 264V272M293 264V272" fill={C.raised} strokeWidth="1.8" />
      <path d="M173 272H301V281H173Z" fill={`url(#${p}-hatch)`} stroke="none" opacity=".6" />
    </Frame>
  );
}

/** Right wing: a night-dark slab with four concentric combination dials. */
function DialDoor({ p }: PieceProps) {
  return (
    <Frame x={328} y={20} w={144} h={260} t={10} mat={C.ink}>
      <rect x="338" y="30" width="124" height="240" fill={`url(#${p}-light)`} stroke="none" opacity=".28" />
      <path d="M346 72H454V252H346Z" fill={C.ink} stroke={C.paper} strokeWidth="2" />
      <path d="M352 80V244" stroke={C.cobalt} strokeWidth="4" />
      <Glint x={351} y={112} />
      <g className={s.ajarR}>
      <path d="M346 72H454V252H346Z" fill={C.deepPaper} stroke={C.paper} strokeWidth="2" />
      <path d="M352 78H448V246H352Z" fill={C.raised} strokeWidth="2.5" />
      <path d="M448 78V246H352Z" fill={`url(#${p}-dot)`} stroke="none" opacity=".55" />
      <path d="M358 86V238M442 86V238" strokeWidth="5" strokeLinecap="round" strokeDasharray="0 19" />
      <g transform="translate(400 144) scale(.88)">
        <circle r="53" fill={C.ink} />
        <g className={s.spinBack}>
          <circle r="50" fill={C.raised} strokeWidth="1.5" />
          <path d={spokes(60, 45, 50)} strokeWidth="1.2" />
          <path d={spokes(12, 41, 50)} strokeWidth="2.6" />
        </g>
        <g className={s.spin}>
          <circle r="38" fill={C.cobalt} strokeWidth="2.5" />
          <path d={spokes(36, 33, 37)} stroke={C.raised} strokeWidth="1.3" />
          <path d={rays(4, 32, 26, 5)} fill={C.raised} stroke="none" />
        </g>
        <g className={s.spinBack}>
          <circle r="26.5" fill={C.wash} strokeWidth="2.5" />
          <path d={spokes(24, 22, 26)} strokeWidth="1.3" />
          <circle cy="-18" r="2.2" fill={C.deep} stroke="none" />
        </g>
        <g className={s.spin}>
          <path d={rays(12, 14, 18.5, 10)} fill={C.ink} strokeWidth="1.5" />
          <circle r="14.5" fill={C.ink} />
          <path d="M-11 0H11" stroke={C.raised} strokeWidth="5" strokeLinecap="round" />
          <circle cx="8.5" r="1.6" fill={C.cobalt} stroke="none" />
        </g>
        <path d="M-6 -62H6L0 -49Z" fill={C.cobalt} strokeWidth="2" />
      </g>
      {/* lever and keyhole */}
      <circle cx="374" cy="220" r="9" fill={C.paper} strokeWidth="2.5" />
      <path d="M374 220H414" strokeWidth="8" strokeLinecap="round" />
      <path d="M374 220H413" stroke={C.cobalt} strokeWidth="3.4" strokeLinecap="round" />
      <rect x="421" y="209" width="15" height="23" rx="7" fill={C.paper} strokeWidth="2" />
      <path d="M428.5 216V225" strokeWidth="4" strokeLinecap="round" />
      </g>
      <path d="M338 252H462V270H338Z" fill={C.graphite} strokeWidth="2.5" />
      <path d="M338 258H462" stroke={C.paper} strokeWidth="1.2" />
      <Plaque x={400} y={51}>III</Plaque>
    </Frame>
  );
}

export function Banks({ p }: PieceProps) {
  return (
    <>
      <WheelDoor p={p} />
      <DialDoor p={p} />
      <SunDoor p={p} />
      {/* triptych hinges */}
      <g fill={C.deepPaper} strokeWidth="2">
        <path d="M143 66H157V92H143ZM143 208H157V234H143ZM317 66H331V92H317ZM317 208H331V234H317Z" />
        <path d="M150 66V92M150 208V234M324 66V92M324 208V234" />
      </g>
    </>
  );
}
