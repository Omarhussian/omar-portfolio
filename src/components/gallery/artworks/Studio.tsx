import s from "../art.module.css";
import { C, Lettering, type PieceProps } from "./parts";

export function Workbench({ p }: PieceProps) {
  return (
    <>
      {/* easel stands behind the bench */}
      <path d="M262 8L226 276M262 8L314 276M263 14V250" strokeWidth="9" strokeLinecap="round" />
      <path d="M262 8L226 276M262 8L314 276M263 14V250" stroke={C.deepPaper} strokeWidth="4" strokeLinecap="round" />
      <path d="M206 30H328V138H206Z" fill={C.ink} stroke="none" />
      <path d="M200 24H322V132H200Z" fill={C.raised} strokeWidth="3.2" />
      <path d="M208 32H314V46H208Z" fill={C.wash} strokeWidth="1.8" />
      <path d="M213 39H219M223 39H229" strokeWidth="3" strokeLinecap="round" />
      <path d="M208 54H252V124H208Z" fill={C.cobalt} strokeWidth="1.8" />
      <path d="M208 54H252V124Z" fill={`url(#${p}-light)`} stroke="none" opacity=".7" />
      <path d="M260 60H312M260 70H300M260 80H308" strokeWidth="3" />
      <path d="M260 92H282V124H260ZM290 92H314V124H290Z" fill={C.paper} strokeWidth="1.8" />
      <path d="M196 132H326V140H196Z" fill={C.deepPaper} strokeWidth="2.6" />
      <path d="M254 4H272V24H254Z" fill={C.deepPaper} strokeWidth="2.4" />
      {/* tool rack */}
      <path d="M22 148V26M172 148V26" strokeWidth="6" />
      <path d="M10 26H184V110H10Z" fill={C.paper} strokeWidth="3" />
      <path d="M20 36H174V100H20Z" fill="none" strokeWidth="2.4" stroke={C.rule} strokeDasharray="0 10" strokeLinecap="round" />
      <path d="M20 52H174M20 68H174M20 84H174" strokeWidth="2.4" stroke={C.rule} strokeDasharray="0 10" strokeLinecap="round" />
      {/* each tool swings from its own peg */}
      <g strokeWidth="2.2">
        <g className={s.wiggle} style={{ animationDelay: "-0.48s" }}>
          <path d="M30 40H42V48H30ZM34 48H38V98H34Z" fill={C.raised} />
          <path d="M26 38H46V50H26Z" fill={C.graphite} />
        </g>
        <g className={s.wiggle} style={{ animationDelay: "-0.36s" }}>
          <path d="M56 40V96L92 96Z" fill={C.wash} />
          <path d="M63 64V89L80 89Z" fill={C.paper} strokeWidth="1.6" />
        </g>
        <g className={s.wiggle} style={{ animationDelay: "-0.24s" }}>
          <path d="M104 46A8 8 0 1 0 116 46L112 52H108ZM107 54H113V96H107Z" fill={C.deepPaper} />
        </g>
        <g className={s.wiggle} style={{ animationDelay: "-0.12s" }}>
          <path d="M128 40L140 70M152 40L140 70M140 70L132 96M140 70L148 96" fill="none" strokeWidth="3.6" strokeLinecap="round" />
          <circle cx="140" cy="68" r="3.4" fill={C.raised} />
        </g>
        <g className={s.wiggle}>
          <path d="M160 40H168V72H160ZM162 72H166L164 98Z" fill={C.cobalt} />
        </g>
      </g>
      {/* jars of brushes */}
      <g transform="translate(52 148)">
        <g className={s.rock}>
          <path d="M-8 -14L-16 -58M2 -14L2 -64M9 -14L18 -54" strokeWidth="5" strokeLinecap="round" />
          <path d="M-8 -14L-16 -54M2 -14L2 -58M9 -14L18 -50" stroke={C.raised} strokeWidth="2" strokeLinecap="round" />
          <path d="M-21 -56C-22 -66 -18 -70 -16 -76C-12 -70 -11 -64 -12 -56Z" fill={C.ink} strokeWidth="1.5" />
          <path d="M-3 -62C-4 -72 0 -78 2 -84C5 -76 8 -70 7 -62Z" fill={C.cobalt} strokeWidth="1.8" />
          <path d="M13 -52L24 -54L23 -66L16 -62Z" fill={C.graphite} strokeWidth="1.8" />
        </g>
        <path d="M-19 -32H21L18 0H-16Z" fill={C.raised} strokeWidth="2.8" />
        <path d="M-18 -18H20L18 0H-16Z" fill={C.wash} strokeWidth="1.8" />
        <Lettering x={1} y={-5} size={10}>React</Lettering>
      </g>
      <g strokeWidth="2.6">
        <path d="M88 122H122V148H88Z" fill={C.cobalt} />
        <path d="M86 112H124V122H86Z" fill={C.ink} />
        <Lettering x={105} y={140} size={12} fill={C.raised}>TS</Lettering>
        <path d="M130 128H164V148H130Z" fill={C.raised} />
        <path d="M128 120H166V128H128Z" fill={C.deepPaper} />
        <Lettering x={147} y={143} size={11}>Next</Lettering>
      </g>
      {/* paint tube, pencil, sheet */}
      <path d="M180 148L186 138H236L244 148Z" fill={C.paper} strokeWidth="2.2" />
      <path d="M196 144H226M200 141H220" strokeWidth="1.4" />
      <path d="M254 148V141L288 138V148Z" fill={C.cobalt} strokeWidth="2.2" />
      <path d="M288 140H296V147H288Z" fill={C.ink} strokeWidth="1" />
      {/* bench */}
      <path d="M6 148H334V166H6Z" fill={C.raised} strokeWidth="3.4" />
      <path d="M6 159H334" strokeWidth="1.5" />
      <path d="M20 166H318V204H20Z" fill={C.paper} strokeWidth="3" />
      <path d="M20 166H318V173H20Z" fill={`url(#${p}-hatch)`} stroke="none" />
      <path d="M32 176H118V198H32ZM126 176H212V198H126ZM220 176H306V198H220Z" fill={C.deepPaper} strokeWidth="2" />
      <path d="M66 187H84M160 187H178M254 187H272" strokeWidth="5" strokeLinecap="round" />
      <path d="M24 204H44V278H24ZM294 204H314V278H294Z" fill={C.raised} strokeWidth="3" />
      <path d="M37 204H44V278H37ZM307 204H314V278H307Z" fill={C.ink} stroke="none" />
      <path d="M44 246H294V258H44Z" fill={C.deepPaper} strokeWidth="2.8" />
      {/* shelf */}
      <path d="M58 218H112V246H58Z" fill={C.wash} strokeWidth="2.6" />
      <path d="M78 218H92V246H78Z" fill={C.cobalt} strokeWidth="1.8" />
      <g fill={C.raised} strokeWidth="2.4">
        <circle cx="140" cy="236" r="10" />
        <circle cx="160" cy="236" r="10" />
        <circle cx="180" cy="236" r="10" />
        <circle cx="150" cy="219" r="10" />
        <circle cx="170" cy="219" r="10" />
      </g>
      <path d="M140 233a3 3 0 1 1-2 5M160 233a3 3 0 1 1-2 5M180 233a3 3 0 1 1-2 5M150 216a3 3 0 1 1-2 5M170 216a3 3 0 1 1-2 5" fill="none" strokeWidth="1.4" />
      <path d="M210 226H280V246H210Z" fill={C.graphite} strokeWidth="2.6" />
      <path d="M234 226C234 216 256 216 256 226" fill="none" strokeWidth="4" />
      <path d="M210 234H280" stroke={C.paper} strokeWidth="1.5" />
    </>
  );
}

export function ReadingBench({ p }: PieceProps) {
  return (
    <>
      {/* lamp light sits behind everything */}
      <path className={s.reveal} d="M196 66L146 176H300L262 66Z" fill={C.wash} stroke="none" />
      <path d="M196 66L146 176H300L262 66Z" fill={`url(#${p}-blue)`} stroke="none" opacity=".35" />
      {/* floor lamp */}
      <path d="M276 250V46C276 20 230 16 230 38" fill="none" strokeWidth="8" strokeLinecap="round" />
      <path d="M276 250V46C276 20 230 16 230 38" fill="none" stroke={C.raised} strokeWidth="3" />
      <path d="M212 36H248L264 68H194Z" fill={C.cobalt} strokeWidth="3.2" />
      <path d="M238 36H248L264 68H242Z" fill={C.deep} stroke="none" />
      <path d="M219 68C219 80 239 80 239 68Z" fill={C.raised} strokeWidth="2.6" />
      <path d="M252 258C252 248 298 248 298 258Z" fill={C.ink} />
      {/* bench */}
      <path d="M30 196H46V258H30ZM214 196H230V258H214Z" fill={C.raised} strokeWidth="3" />
      <path d="M40 196H46V258H40ZM224 196H230V258H224Z" fill={C.ink} stroke="none" />
      <path d="M46 226H214V236H46Z" fill={C.deepPaper} strokeWidth="2.6" />
      <path d="M10 176H250V198H10Z" fill={C.raised} strokeWidth="3.4" />
      <path d="M10 190H250V198H10Z" fill={`url(#${p}-hatch)`} strokeWidth="1.5" />
      <path d="M12 162C6 162 6 178 12 178H126C132 178 132 162 126 162Z" fill={C.wash} strokeWidth="3" />
      <path d="M12 170H126" strokeWidth="1.4" strokeDasharray="6 4" />
      {/* stack on the cushion */}
      <g strokeWidth="2.6">
        <path d="M20 142H114V162H20Z" fill={C.cobalt} />
        <path d="M28 142H36V162H28ZM96 142H104V162H96Z" fill={C.raised} strokeWidth="1.6" />
        <path d="M46 152H86" stroke={C.raised} strokeWidth="2.6" />
        <path d="M30 124H120V142H30Z" fill={C.raised} />
        <path d="M108 124H120V142H108Z" fill={C.ink} />
        <path d="M42 133H92" strokeWidth="2" />
        <path d="M18 102H106V124H18Z" fill={C.ink} />
        <path d="M28 108H92M28 118H92" stroke={C.paper} strokeWidth="1.8" />
        <path d="M34 86H112V102H34Z" fill={C.wash} />
        <path d="M34 91H60M34 97H60" strokeWidth="1.5" />
        <path d="M66 86H74V102H66Z" fill={C.cobalt} strokeWidth="1.5" />
        <path d="M22 70L98 64L99 80L24 86Z" fill={C.deepPaper} />
        <path d="M26 74L84 69" strokeWidth="1.8" />
        <path d="M88 65L89 81M92 65L93 81" strokeWidth="1.4" />
      </g>
      {/* coffee on the stack */}
      <path d="M50 44H78V62C78 68 52 70 50 62Z" fill={C.raised} strokeWidth="2.6" />
      <path d="M78 48C88 46 88 60 78 60" fill="none" strokeWidth="2.6" />
      <path className={s.reveal} d="M58 38C54 32 62 28 58 22M69 38C65 32 73 28 69 22" fill="none" strokeWidth="2.2" strokeLinecap="round" />
      {/* open book under the lamp */}
      <path d="M146 176C150 160 178 156 194 168C210 156 238 160 242 176Z" fill={C.ink} />
      <path d="M150 170C156 152 182 150 194 164C206 150 232 152 238 170C222 164 206 166 194 174C182 166 166 164 150 170Z" fill={C.raised} strokeWidth="2.6" />
      <path d="M194 164V174" strokeWidth="2.2" />
      <path d="M162 162C170 158 178 159 186 163M165 158C172 155 180 156 187 160M202 163C210 159 218 158 226 162M202 159C209 155 217 154 223 157" fill="none" strokeWidth="1.5" />
      <g transform="translate(194 165)">
        <path className={s.flip} d="M0 0C10 -15 28 -18 42 -10L40 -5C28 -12 12 -9 1 3Z" fill={C.raised} strokeWidth="2" />
        <path className={s.flip} style={{ animationDelay: "0.55s" }} d="M0 0C10 -15 28 -18 42 -10L40 -5C28 -12 12 -9 1 3Z" fill={C.paper} strokeWidth="2" />
        <path className={s.sway} d="M0 0C2 -18 14 -26 30 -24C20 -18 10 -10 4 2Z" fill={C.paper} strokeWidth="2.2" />
      </g>
      {/* magazines below */}
      <path d="M70 214H150V226H70ZM78 204H144V214H78Z" fill={C.paper} strokeWidth="2.2" />
      <path d="M160 226V206L176 204V226ZM176 226V202H190V226Z" fill={C.cobalt} strokeWidth="2.2" />
    </>
  );
}

export function ArcadeCabinet({ p }: PieceProps) {
  return (
    <>
      {/* side panel gives the cabinet its depth */}
      <path d="M136 14L172 26V92L160 108V168L176 190V216L168 224V328L136 338Z" fill={C.deep} strokeWidth="3.2" />
      <path d="M136 120L160 108V168L176 190V216L168 224V328L136 338Z" fill={`url(#${p}-light)`} stroke="none" opacity=".6" />
      <path d="M146 250L162 262V288L146 276Z" fill={C.cobalt} strokeWidth="2" />
      {/* body */}
      <path d="M14 14H136V338H14Z" fill={C.cobalt} strokeWidth="3.4" />
      {/* marquee */}
      <path d="M8 8H142V52H8Z" fill={C.raised} strokeWidth="3.4" />
      <path d="M14 14H136V46H14Z" fill={C.ink} strokeWidth="1.5" />
      <path d="M14 46L60 14H14ZM136 14L98 46H136Z" fill={`url(#${p}-light)`} stroke="none" opacity=".5" />
      <Lettering x={75} y={39} size={26} spacing={4} fill={C.raised}>SNAKE</Lettering>
      {/* screen */}
      <path d="M20 58H130V164H20Z" fill={C.deepPaper} strokeWidth="2.8" />
      <path d="M28 66H122V156H28Z" fill={C.ink} strokeWidth="2.4" />
      <path d="M34 72H116V150H34Z" fill="none" stroke={C.graphite} strokeWidth="1.5" strokeDasharray="3 3" />
      <g className={s.frameA} fill={C.raised} stroke="none">
        <path d="M42 130h7v7h-7zM50 130h7v7h-7zM58 130h7v7h-7zM66 130h7v7h-7zM66 122h7v7h-7zM66 114h7v7h-7zM66 106h7v7h-7zM74 106h7v7h-7zM82 106h7v7h-7z" />
        <path d="M90 106h7v7h-7z" fill={C.cobalt} />
      </g>
      <g className={s.frameB} fill={C.raised} stroke="none">
        <path d="M50 130h7v7h-7zM58 130h7v7h-7zM66 130h7v7h-7zM66 122h7v7h-7zM66 114h7v7h-7zM66 106h7v7h-7zM74 106h7v7h-7zM82 106h7v7h-7zM90 106h7v7h-7z" />
        <path d="M98 106h7v7h-7z" fill={C.cobalt} />
      </g>
      <path className={s.glint} d="M98 86h7v7h-7z" fill={C.wash} stroke="none" />
      <g className={s.coin}>
        <Lettering x={75} y={149} size={8.5} spacing={1} fill={C.wash}>INSERT COIN</Lettering>
      </g>
      <path d="M42 80h20" stroke={C.graphite} strokeWidth="3" />
      <path d="M96 66H110L70 156H56Z" fill={C.raised} stroke="none" opacity=".1" />
      {/* control deck */}
      <path d="M20 164H130L144 198H6Z" fill={C.raised} strokeWidth="3.2" />
      <path d="M6 198H144V216H6Z" fill={C.paper} strokeWidth="3.2" />
      <path d="M6 206H144V216H6Z" fill={`url(#${p}-hatch)`} strokeWidth="1.4" />
      <ellipse cx="46" cy="186" rx="13" ry="5" fill={C.ink} />
      <g transform="translate(46 186)">
        <g className={s.ring}>
          <path d="M0 0V-22" strokeWidth="5" />
          <circle cy="-26" r="8" fill={C.cobalt} strokeWidth="2.6" />
          <circle cx="-2.5" cy="-29" r="2" fill={C.raised} stroke="none" />
        </g>
      </g>
      <g strokeWidth="2.4">
        <ellipse cx="88" cy="187" rx="9" ry="5" fill={C.ink} />
        <ellipse cx="88" cy="184" rx="9" ry="5" fill={C.wash} />
        <ellipse cx="113" cy="180" rx="9" ry="5" fill={C.ink} />
        <ellipse cx="113" cy="177" rx="9" ry="5" fill={C.cobalt} />
      </g>
      {/* front and coin door */}
      <path d="M26 228H124V322H26Z" fill={C.deep} strokeWidth="2.4" />
      <path d="M26 322L124 228V322Z" fill={`url(#${p}-light)`} stroke="none" opacity=".45" />
      <path d="M46 238H104V306H46Z" fill={C.deepPaper} strokeWidth="2.8" />
      <path d="M54 246H72V270H54ZM78 246H96V270H78Z" fill={C.raised} strokeWidth="2.2" />
      <path d="M63 251V262M87 251V262" strokeWidth="3" strokeLinecap="round" />
      <path d="M56 280H94V296H56Z" fill={C.ink} strokeWidth="2" />
      <path d="M8 324H142V338H8Z" fill={C.ink} strokeWidth="2" />
    </>
  );
}
