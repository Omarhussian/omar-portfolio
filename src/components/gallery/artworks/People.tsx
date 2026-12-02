import s from "../art.module.css";
import { C, Frame, Lettering, type PieceProps } from "./parts";

export function Portrait({ p }: PieceProps) {
  return (
    <>
      <Frame x={2} y={2} w={238} h={308} t={24} fill={C.raised} mat={C.wash}>
        <clipPath id={`${p}-clip`}>
          <rect x="26" y="26" width="190" height="260" />
        </clipPath>
        <g clipPath={`url(#${p}-clip)`}>
          <path d="M26 26H216V286H26Z" fill={C.paper} stroke="none" />
          <circle cx="121" cy="128" r="86" fill={C.wash} strokeWidth="2" />
          <path d="M121 42A86 86 0 0 1 121 214Z" fill={`url(#${p}-blue)`} stroke="none" />
          <path d="M26 56H58M26 64H50M26 72H44" strokeWidth="1.8" />
          {/* coat */}
          <path d="M20 292C22 246 46 226 92 212L121 226L152 212C196 226 220 246 222 292Z" fill={C.cobalt} strokeWidth="3.4" />
          <path d="M170 220C198 232 216 252 222 292H176Z" fill={C.deep} stroke="none" />
          <path d="M44 292C46 272 50 260 58 250" fill="none" strokeWidth="2.4" />
          {/* shirt and neck */}
          <path d="M98 204L121 290L144 204Z" fill={C.raised} strokeWidth="2.6" />
          <path d="M102 168H140V206C136 222 108 222 102 206Z" fill={C.paper} strokeWidth="3" />
          <path d="M102 184C114 198 130 196 140 182V206C136 222 108 222 102 206Z" fill={`url(#${p}-hatch)`} stroke="none" />
          <path d="M100 204L90 214L108 236L121 222ZM142 204L152 214L134 236L121 222Z" fill={C.raised} strokeWidth="2.6" />
          <path d="M121 232V290" strokeWidth="1.6" strokeDasharray="1 11" strokeLinecap="round" />
          {/* lapels */}
          <path d="M90 210L70 226L66 246L80 250L74 258L110 292H121Z" fill={C.deep} strokeWidth="3" />
          <path d="M152 210L172 226L176 246L162 250L168 258L134 292H121Z" fill={C.deep} strokeWidth="3" />
          <path d="M176 262H200V268H176Z" fill={C.ink} strokeWidth="1" />
          <path d="M184 262L181 246M191 262L192 243" strokeWidth="3.5" stroke={C.raised} />
          <path d="M184 262L181 246M191 262L192 243" strokeWidth="1.3" />
          {/* head, turned a little to the right */}
          <path d="M83 124C76 118 70 126 74 136C76 146 82 150 88 148Z" fill={C.paper} strokeWidth="2.8" />
          <path d="M77 130C80 132 82 136 82 141" fill="none" strokeWidth="1.5" />
          <path d="M84 104C82 130 86 152 96 168C104 180 116 188 126 188C138 187 150 174 155 158C159 144 160 126 158 104C150 84 96 80 84 104Z" fill={C.raised} strokeWidth="3.2" />
          <path d="M84 110C83 134 86 152 96 168C104 180 116 188 126 188C112 178 100 158 98 130Z" fill={`url(#${p}-dot)`} stroke="none" />
          {/* hair */}
          <path
            d="M80 134C70 112 70 80 86 64C100 48 128 42 146 54C166 60 172 84 160 120C160 110 158 102 154 96C146 100 138 98 132 92C128 98 116 102 104 98C98 104 92 112 90 122L86 136Z"
            fill={C.ink}
            strokeWidth="2.6"
          />
          <path d="M92 80C100 66 116 58 132 62M86 96C90 88 96 82 104 78M116 80C126 72 140 70 150 78M142 88C148 86 154 88 158 92" fill="none" stroke={C.cobalt} strokeWidth="2.4" strokeLinecap="round" />
          {/* features */}
          <path d="M103 121C109 116 116 116 121 120M136 119C142 115 149 116 153 120" fill="none" strokeWidth="4" strokeLinecap="round" />
          <path d="M105 133C109 128 117 128 121 133C116 137 109 137 105 133ZM137 132C141 127 149 127 152 132C148 136 141 136 137 132Z" fill={C.paper} strokeWidth="1.8" />
          <circle cx="114.5" cy="132" r="3" fill={C.ink} stroke="none" />
          <circle cx="146" cy="131" r="3" fill={C.ink} stroke="none" />
          {/* a wink for whoever walks up */}
          <g className={s.wink}>
            <path d="M135 126H154V137H135Z" fill={C.raised} stroke="none" />
            <path d="M137 134C141 130 148 130 152 134" fill="none" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M144 162C147 160 149 158 150 154" fill="none" strokeWidth="2.6" strokeLinecap="round" />
          </g>
          <path d="M132 128C134 138 139 144 138 149C135 152 130 152 127 150" fill="none" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M118 166C126 169 136 168 144 162" fill="none" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M126 174C130 175 134 175 137 173" fill="none" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      </Frame>
      {/* carved corners and a name tab */}
      <path d="M8 8H24V24H8ZM218 8H234V24H218ZM8 288H24V304H8ZM218 288H234V304H218Z" fill={C.cobalt} strokeWidth="2" />
      <path d="M16 11L21 16L16 21L11 16ZM226 11L231 16L226 21L221 16ZM16 291L21 296L16 301L11 296ZM226 291L231 296L226 301L221 296Z" fill={C.raised} strokeWidth="1.2" />
      <path d="M86 288H156V306H86Z" fill={C.ink} strokeWidth="2" />
      <Lettering x={121} y={301} size={11} spacing={3} fill={C.paper}>OMAR</Lettering>
    </>
  );
}

const PLATES = [
  { name: "Adree", x: 70, top: true },
  { name: "Significa", x: 160, top: false },
  { name: "E-Vastel", x: 250, top: true },
  { name: "IT-Fusion", x: 340, top: false },
  { name: "Guardianslabs", x: 430, top: true },
] as const;

/** Abstract engravings, one per plate. They are ornaments, not company marks. */
const ENGRAVINGS = [
  "M-22 12V-4L0 -16L22 -4V12ZM-8 12V0H8V12M-22 -4H22",
  "M-24 12H24M-24 4H24L14 -4H-14ZM-14 -4L-6 -14H6L14 -4",
  "M-24 8C-16 -4 -8 -4 0 8C8 -4 16 -4 24 8M-24 -4C-16 -16 -8 -16 0 -4C8 -16 16 -16 24 -4",
  "M-22 10L0 -14L22 10ZM-11 -2H11M0 -14V10M-11 -2L0 10L11 -2",
  "M0 -16L20 -9V0C20 9 10 14 0 17C-10 14 -20 9 -20 0V-9ZM-8 0L-2 6L9 -6",
] as const;

export function TimelineWall({ p }: PieceProps) {
  return (
    <>
      {/* wire linking the plates */}
      <path d="M70 92V120M160 120V148M250 92V120M340 120V148M430 92V120" strokeWidth="2.6" />
      <path d="M8 120H492" strokeWidth="7" strokeLinecap="round" />
      <path d="M10 120H490" stroke={C.raised} strokeWidth="2.2" strokeDasharray="12 6" />
      <path d="M482 110L496 120L482 130Z" fill={C.ink} />
      {PLATES.map((plate, i) => (
        <g key={plate.name}>
          <Frame x={plate.x - 66} y={plate.top ? 4 : 146} w={126} h={86} t={8} fill={i === 4 ? C.cobalt : C.raised} mat={i % 2 ? C.paper : C.wash}>
            <path d={`M${plate.x - 58} ${plate.top ? 56 : 198}L${plate.x + 52} ${plate.top ? 12 : 154}V${plate.top ? 60 : 202}H${plate.x - 58}Z`} fill={`url(#${p}-${i % 2 ? "dot" : "blue"})`} stroke="none" opacity=".5" />
            <g transform={`translate(${plate.x - 3} ${plate.top ? 37 : 179})`}>
              <path d={ENGRAVINGS[i]} fill={C.raised} strokeWidth="2.4" />
            </g>
            <path d={`M${plate.x - 58} ${plate.top ? 62 : 204}H${plate.x + 52}V${plate.top ? 82 : 224}H${plate.x - 58}Z`} fill={C.raised} strokeWidth="2" />
            <Lettering x={plate.x - 3} y={plate.top ? 76 : 218} size={plate.name.length > 10 ? 11.5 : 13} spacing={0.2}>
              {plate.name}
            </Lettering>
          </Frame>
          <circle cx={plate.x} cy="120" r="9" fill={i === 4 ? C.cobalt : C.raised} strokeWidth="3" />
          <circle cx={plate.x} cy="120" r="3" fill={i === 4 ? C.raised : C.ink} stroke="none" />
        </g>
      ))}
      {/* each node lights as the marker reaches it */}
      {PLATES.map((plate) => (
        <g key={plate.name} transform={`translate(${plate.x} 120)`}>
          <g className={s.node} style={{ animationDelay: `${(((plate.x - 40) / 420) * 5).toFixed(2)}s` }}>
            <circle r="15" fill="none" stroke={C.cobalt} strokeWidth="2" strokeDasharray="3 4" />
            <circle r="9" fill={C.cobalt} strokeWidth="3" />
            <circle r="3.4" fill={C.raised} stroke="none" />
          </g>
        </g>
      ))}
      <g transform="translate(40 120)">
        <g className={s.reveal}>
          <path className={s.travel} d="M0 -7L7 0L0 7L-7 0Z" fill={C.cobalt} strokeWidth="2" />
        </g>
      </g>
    </>
  );
}

export function CuratorDesk({ p }: PieceProps) {
  return (
    <>
      {/* curator */}
      <path d="M84 168C86 134 100 124 130 118H162C192 124 206 134 208 168Z" fill={C.graphite} strokeWidth="3.2" />
      <path d="M176 124C198 130 206 142 208 168H180Z" fill={`url(#${p}-dot)`} stroke="none" />
      <path d="M128 118L146 160L164 118Z" fill={C.raised} strokeWidth="2.6" />
      <path d="M128 118L114 132L122 140L116 146L142 168L146 160ZM164 118L178 132L170 140L176 146L150 168L146 160Z" fill={C.ink} strokeWidth="2" />
      <path d="M134 100H158V118C154 126 138 126 134 118Z" fill={C.paper} strokeWidth="2.8" />
      <path d="M134 108C142 116 152 116 158 106V118C154 126 138 126 134 118Z" fill={`url(#${p}-hatch)`} stroke="none" />
      <g transform="translate(146 112)">
        <g className={s.sway}>
          <g transform="translate(-146 -112)">
            <circle cx="164" cy="30" r="17" fill={C.ink} />
            <path d="M156 22C162 16 172 18 175 26" fill="none" stroke={C.graphite} strokeWidth="2.2" strokeLinecap="round" />
            <path d="M118 62C116 86 124 112 146 114C168 112 176 86 174 62C170 40 122 40 118 62Z" fill={C.raised} strokeWidth="3.2" />
            <path d="M174 62C177 86 168 112 146 114C158 104 164 88 163 66Z" fill={`url(#${p}-dot)`} stroke="none" />
            <path d="M116 78C108 50 120 30 148 30C176 30 184 54 176 78C174 66 168 56 158 52C148 60 130 62 122 60C119 66 118 72 116 78Z" fill={C.ink} strokeWidth="2.4" />
            <path d="M126 46C134 38 148 36 158 40" fill="none" stroke={C.graphite} strokeWidth="2.2" strokeLinecap="round" />
            <g fill={C.wash} strokeWidth="2.6">
              <circle cx="132" cy="78" r="10" />
              <circle cx="157" cy="78" r="10" />
              <path d="M142 77C144 75 146 75 147 77M167 76L175 73M122 76L118 74" fill="none" strokeWidth="2.2" />
            </g>
            <circle cx="132" cy="78" r="2.6" fill={C.ink} stroke="none" />
            <circle cx="156" cy="78" r="2.6" fill={C.ink} stroke="none" />
            <path d="M144 84C142 90 142 92 146 93M136 101C142 105 150 104 154 100" fill="none" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </g>
      </g>
      <circle cx="122" cy="150" r="5" fill={C.cobalt} strokeWidth="1.8" />
      {/* desk */}
      <path d="M20 178H280V278H20Z" fill={C.raised} strokeWidth="3.4" />
      <path d="M8 160H292V178H8Z" fill={C.paper} strokeWidth="3.4" />
      <path d="M20 178H280V187H20Z" fill={`url(#${p}-hatch)`} stroke="none" />
      <path d="M32 198H104V266H32ZM114 198H186V266H114ZM196 198H268V266H196Z" fill={C.paper} strokeWidth="2.2" />
      <path d="M40 206H96V258H40ZM122 206H178V258H122ZM204 206H260V258H204Z" fill={C.wash} strokeWidth="1.5" />
      <path d="M40 258L96 206V258ZM122 258L178 206V258ZM204 258L260 206V258Z" fill={`url(#${p}-blue)`} stroke="none" opacity=".75" />
      <path d="M12 276H288V288H12Z" fill={C.ink} strokeWidth="2" />
      {/* hands folded over a brief */}
      <path d="M108 160L116 150H176L184 160Z" fill={C.raised} strokeWidth="2.4" />
      <path d="M126 155H150M130 152H146" strokeWidth="1.3" />
      <path d="M94 160C92 148 104 144 118 150L132 152C138 154 136 160 130 160ZM198 160C200 148 188 144 176 150L162 152C156 154 158 160 164 160Z" fill={C.paper} strokeWidth="2.6" />
      {/* sign */}
      <path d="M14 160L22 122H92L100 160Z" fill={C.ink} strokeWidth="2" />
      <path d="M10 118H94V152H10Z" fill={C.cobalt} strokeWidth="3" />
      <Lettering x={52} y={132} size={10} spacing={0.3} fill={C.raised}>COMMISSIONS</Lettering>
      <Lettering x={52} y={146} size={10} spacing={1} fill={C.wash}>OPEN</Lettering>
      {/* bell */}
      <path d="M212 160H262V154H212Z" fill={C.ink} strokeWidth="2" />
      <g transform="translate(237 154)">
        <g className={s.ring}>
          <path d="M-20 0C-20 -26 20 -26 20 0Z" fill={C.deepPaper} strokeWidth="3" />
          <path d="M4 -19C18 -16 20 -8 20 0H8C10 -8 9 -14 4 -19Z" fill={`url(#${p}-dot)`} stroke="none" />
          <path d="M-12 -8C-11 -12 -8 -14 -5 -15" fill="none" stroke={C.raised} strokeWidth="3" strokeLinecap="round" />
          <path d="M0 -20V-25" strokeWidth="4" />
          <circle cy="-27" r="4.5" fill={C.cobalt} strokeWidth="2.2" />
        </g>
      </g>
      <g className={s.reveal}>
        <path className={s.ding} d="M208 130L200 122M214 118L209 108M264 130L273 122M259 118L265 108" strokeWidth="2.8" strokeLinecap="round" />
      </g>
    </>
  );
}
