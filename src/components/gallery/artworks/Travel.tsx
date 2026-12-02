import s from "../art.module.css";
import { C, Frame, type PieceProps } from "./parts";

/** Distances from the vanishing point follow 1.5^k so the drive loop is seamless. */
const STEPS = [2, 3, 4.5, 6.75, 10.1, 15.2, 22.8, 34.2, 51.3, 76.9, 115.3, 173];

function dashes(): string {
  return STEPS.map((y) => {
    const far = y;
    const near = y * 1.26;
    const w = 0.05;
    return `M${(-far * w).toFixed(2)} ${far.toFixed(1)}H${(far * w).toFixed(2)}L${(near * w).toFixed(2)} ${near.toFixed(1)}H${(-near * w).toFixed(2)}Z`;
  }).join("");
}

function poles(): string {
  return STEPS.slice(1, 10)
    .map((d) => {
      const x = (-d * 1.62).toFixed(1);
      const top = (-d * 1.15).toFixed(1);
      const w = (d * 0.045).toFixed(2);
      const arm = (d * 0.2).toFixed(1);
      const armY = (-d * 1.02).toFixed(1);
      return `M${x} ${(d * 0.5).toFixed(1)}V${top}h${w}V${(d * 0.5).toFixed(1)}ZM${x} ${armY}m-${arm} 0h${(d * 0.45).toFixed(1)}v${w}h-${(d * 0.45).toFixed(1)}z`;
    })
    .join("");
}

const DASHES = dashes();
const POLES = poles();

export function Road({ p }: PieceProps) {
  return (
    <Frame x={2} y={2} w={330} h={260} t={16} fill={C.ink} mat={C.wash}>
      <clipPath id={`${p}-clip`}>
        <rect x="18" y="18" width="298" height="228" />
      </clipPath>
      <g clipPath={`url(#${p}-clip)`}>
        {/* sky */}
        <path d="M18 18H316V62H18Z" fill={C.cobalt} stroke="none" />
        <path d="M18 62H316V92H18Z" fill={`url(#${p}-blue)`} stroke="none" />
        <circle cx="190" cy="104" r="50" fill={C.raised} strokeWidth="2.5" />
        <path d="M140 92H240M141 100H239M140 108H240" stroke={C.cobalt} strokeWidth="2" />
        <path d="M40 50h44M58 43h40M232 40h58M250 47h28" stroke={C.raised} strokeWidth="4" strokeLinecap="round" />
        {/* ridges */}
        <path d="M14 122L52 88L74 104L108 78L150 122Z" fill={C.deep} strokeWidth="2.5" />
        <path d="M108 78L118 104L104 98L92 122H150Z" fill={C.ink} stroke="none" />
        <path d="M52 88L58 110L46 106L40 122H74Z" fill={C.ink} stroke="none" />
        <path d="M204 122L246 92L268 106L300 80L324 98V122Z" fill={C.deep} strokeWidth="2.5" />
        <path d="M300 80L306 104L292 100L284 122H324V98Z" fill={C.ink} stroke="none" />
        {/* plain */}
        <path d="M14 120H320V250H14Z" fill={C.paper} strokeWidth="2.5" />
        <path
          d="M176 120L14 134M176 120L14 152M176 120L14 178M176 120L14 214M176 120L322 132M176 120L322 148M176 120L322 170M176 120L322 202M176 120L322 246"
          strokeWidth="1.3"
        />
        <path d="M176 120L14 152V178ZM176 120L14 214V250H30ZM176 120L322 148V170ZM176 120L322 202V236Z" fill={`url(#${p}-dot)`} stroke="none" />
        {/* road */}
        <path d="M175 120L36 252H316L177 120Z" fill={C.ink} strokeWidth="2" />
        <path d="M175.6 120L50 250H58Z M176.4 120L302 250H294Z" fill={C.raised} stroke="none" />
        <g transform="translate(176 120)">
          <g className={s.drive}>
            <path d={DASHES} fill={C.raised} stroke="none" />
            <path d={POLES} fill={C.ink} stroke="none" />
          </g>
        </g>
        {/* the car, seen from behind: scaling about the vanishing point drives it down the lane */}
        <g transform="translate(176 120)">
        <g className={s.carGo}>
        <g transform="translate(51 76)" strokeWidth="2.4">
          <path d="M-35 24H35L30 30H-30Z" fill={C.graphite} stroke="none" />
          <path d="M-28 14H-18V27H-28ZM18 14H28V27H18Z" fill={C.ink} />
          <path d="M-32 18V2C-32 -4 -28 -6 -23 -6L-16 -22C-15 -25 -12 -26 -9 -26H9C12 -26 15 -25 16 -22L23 -6C28 -6 32 -4 32 2V18Z" fill={C.cobalt} />
          <path d="M-18 -6L-12 -20H12L18 -6Z" fill={C.wash} strokeWidth="2" />
          <path d="M-8 -6L2 -20H8L-2 -6Z" fill={C.raised} stroke="none" />
          <path d="M-30 1H-18V8H-30ZM18 1H30V8H18Z" fill={C.raised} strokeWidth="1.8" />
          <path d="M-10 4H10V11H-10Z" fill={C.paper} strokeWidth="1.6" />
          <path d="M-34 14H34V20H-34Z" fill={C.deepPaper} strokeWidth="2" />
        </g>
        </g>
        </g>
      </g>
    </Frame>
  );
}

export function Sky({ p }: PieceProps) {
  return (
    <>
      <clipPath id={`${p}-clip`}>
        <path d="M28 284V148A119 119 0 0 1 266 148V284Z" />
      </clipPath>
      {/* stone surround */}
      <path d="M12 302V152A141 141 0 0 1 294 152V302Z" fill={C.ink} stroke="none" />
      <path d="M6 290V148A141 141 0 0 1 288 148V290Z" fill={C.raised} strokeWidth="3.5" />
      <path
        d="M6 148H28M266 148H288M6 196H28M266 196H288M6 244H28M266 244H288M13 103L34 110M281 103L260 110M34 62L53 76M260 62L241 76M67 30L80 50M227 30L214 50M110 12L116 33M184 12L178 33"
        strokeWidth="1.8"
      />
      <path d="M134 2H160L156 38H138Z" fill={C.deepPaper} strokeWidth="2.5" />
      <g clipPath={`url(#${p}-clip)`}>
        <rect x="26" y="26" width="244" height="262" fill={C.cobalt} stroke="none" />
        <path d="M26 150H270V262H26Z" fill={C.wash} stroke="none" />
        <path d="M26 112H270V150H26Z" fill={`url(#${p}-light)`} stroke="none" />
        <path d="M26 150H270V172H26Z" fill={`url(#${p}-blue)`} stroke="none" />
        <circle cx="206" cy="122" r="18" fill={C.raised} strokeWidth="2.5" />
        <circle cx="206" cy="122" r="25" fill="none" stroke={C.raised} strokeWidth="2" strokeDasharray="3 7" />
        {/* flight paths */}
        <g fill="none" stroke={C.raised} strokeWidth="2.6" strokeLinecap="round">
          <path d="M28 117A225 225 0 0 1 266 102" strokeDasharray="9 8" />
          <path d="M28 222A190 190 0 0 1 250 160" stroke={C.ink} strokeWidth="1.8" strokeDasharray="2 7" />
        </g>
        {/* clouds */}
        <g className={s.drift}>
          <path d="M34 140C34 128 48 125 54 130C58 117 78 116 83 127C94 122 105 130 101 140Z" fill={C.raised} strokeWidth="2.4" />
          <path d="M46 140C50 134 58 135 60 140ZM76 140C80 132 92 133 94 140Z" fill={`url(#${p}-blue)`} stroke="none" />
        </g>
        <g className={s.drift} style={{ animationDelay: "-3s", animationDirection: "alternate-reverse" }}>
          <path d="M160 176C160 162 178 158 185 166C190 148 218 148 224 163C238 156 256 164 252 176Z" fill={C.raised} strokeWidth="2.4" />
          <path d="M176 176C182 167 194 168 197 176ZM216 176C222 164 240 166 243 176Z" fill={`url(#${p}-blue)`} stroke="none" />
          <path d="M44 208C44 200 54 197 60 202C64 193 80 193 84 202C92 199 100 203 98 208Z" fill={C.raised} strokeWidth="2.2" />
        </g>
        {/* sea and islands */}
        <path d="M26 252H270V290H26Z" fill={C.deep} strokeWidth="2.5" />
        <path d="M30 252L58 234L76 241L98 229L134 252Z" fill={C.raised} strokeWidth="2.4" />
        <path d="M98 229L103 244L92 252H134Z" fill={`url(#${p}-hatch)`} stroke="none" />
        <path d="M196 252L222 240L236 244L270 232V252Z" fill={C.paper} strokeWidth="2.4" />
        <path d="M70 261h34M120 266h26M52 273h22M160 261h46M190 273h40M112 279h44" stroke={C.wash} strokeWidth="2" strokeLinecap="round" />
        {/* plane rides a circle centred far below the glass */}
        <g transform="translate(160 300)">
          <g className={s.arc}>
            <g transform="translate(0 -225)" strokeWidth="2">
              <path d="M-4 -2L-14 -17H-8L8 -3Z" fill={C.deepPaper} />
              <path d="M-24 -1L-30 -13H-24L-15 -3C2 -6 14 -5 22 0C25 3 22 6 14 6C2 8 -14 7 -24 4Z" fill={C.raised} />
              <path d="M2 3L-12 19H-5L14 4Z" fill={C.paper} />
              <path d="M-12 .5H10" stroke={C.cobalt} strokeWidth="2" strokeDasharray="2 2.5" />
            </g>
          </g>
        </g>
      </g>
      {/* glazing bars */}
      <g fill="none">
        <path d="M147 29V284M28 148H266M28 216H266" strokeWidth="7" />
        <path d="M147 29V284M28 148H266M28 216H266" stroke={C.raised} strokeWidth="3" />
        <path d="M28 284V148A119 119 0 0 1 266 148V284" strokeWidth="3.5" />
      </g>
      <path d="M120 148A27 27 0 0 1 174 148Z" fill={C.raised} strokeWidth="2.6" />
      <path d="M140 209h14v14h-14z" fill={C.cobalt} strokeWidth="2" />
      <path d="M2 284H292V303H2Z" fill={C.raised} strokeWidth="3.5" />
      <path d="M2 296H292V303H2Z" fill={`url(#${p}-hatch)`} strokeWidth="1.5" />
    </>
  );
}
