"use client";

import { useEffect, useRef } from "react";
import type { ExhibitId, Facing } from "./types";
import styles from "./Character.module.css";

interface CharacterProps {
  walking: boolean;
  facing: Facing;
  looking: boolean;
  running?: boolean;
  hopCount?: number;
  nearestId?: ExhibitId | null;
  disabled?: boolean;
}

/** A hand-drawn visitor; each lower limb rotates around its own knee. */
export default function Character({
  walking,
  facing,
  looking,
  running = false,
  hopCount = 0,
  nearestId = null,
  disabled = false,
}: CharacterProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const bubbleRef = useRef<SVGGElement>(null);
  const arrivalRef = useRef<ExhibitId | null>(null);
  const idleIndexRef = useRef(0);
  const playedHopRef = useRef(0);
  const previousFacingRef = useRef(facing);

  useEffect(() => {
    const svg = svgRef.current;
    if (previousFacingRef.current === facing) return;
    previousFacingRef.current = facing;
    if (!svg || disabled) return;
    svg.dataset.turn = "true";
    const timer = window.setTimeout(() => { delete svg.dataset.turn; }, 220);
    return () => {
      window.clearTimeout(timer);
      delete svg.dataset.turn;
    };
  }, [facing, disabled]);

  useEffect(() => {
    const svg = svgRef.current;
    if (playedHopRef.current === hopCount) return;
    playedHopRef.current = hopCount;
    if (!svg || disabled) return;
    svg.dataset.hop = "true";
    const timer = window.setTimeout(() => { delete svg.dataset.hop; }, 720);
    return () => {
      window.clearTimeout(timer);
      delete svg.dataset.hop;
    };
  }, [hopCount, disabled]);

  useEffect(() => {
    if (walking || !nearestId) arrivalRef.current = null;
    if (walking || !nearestId || disabled || arrivalRef.current === nearestId) return;
    arrivalRef.current = nearestId;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animation = bubbleRef.current?.animate([
      { opacity: 0, transform: "translateY(5px) scale(0.8)" },
      { opacity: 1, transform: "translateY(0) scale(1)", offset: 0.15 },
      { opacity: 1, transform: "translateY(-2px) scale(1)", offset: 0.8 },
      { opacity: 0, transform: "translateY(-6px) scale(0.95)" },
    ], { duration: 1200, easing: "ease-out" });
    return () => animation?.cancel();
  }, [nearestId, walking, disabled]);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || walking || disabled) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let nextTimer = 0;
    let clearTimer = 0;
    function performIdle() {
      if (!svg || motion.matches || document.hidden) return;
      const idles = ["look", "satchel", "yawn"];
      svg.dataset.idle = idles[idleIndexRef.current % idles.length];
      idleIndexRef.current += 1;
      clearTimer = window.setTimeout(() => { delete svg.dataset.idle; }, 1600);
      nextTimer = window.setTimeout(performIdle, 4000);
    }
    function reset() {
      window.clearTimeout(nextTimer);
      window.clearTimeout(clearTimer);
      if (svg) delete svg.dataset.idle;
      if (!motion.matches && !document.hidden) nextTimer = window.setTimeout(performIdle, 5000);
    }
    reset();
    const events = ["keydown", "pointerdown", "pointermove", "wheel", "focusin", "input"] as const;
    events.forEach((event) => window.addEventListener(event, reset, { capture: true, passive: true }));
    motion.addEventListener("change", reset);
    document.addEventListener("visibilitychange", reset);
    return () => {
      window.clearTimeout(nextTimer);
      window.clearTimeout(clearTimer);
      delete svg.dataset.idle;
      events.forEach((event) => window.removeEventListener(event, reset, true));
      motion.removeEventListener("change", reset);
      document.removeEventListener("visibilitychange", reset);
    };
  }, [walking, disabled, hopCount]);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 120 230"
      width="100%"
      height="100%"
      aria-hidden="true"
      focusable="false"
      className={`${styles.character} ${walking ? styles.walking : styles.idle} ${looking && !walking ? styles.looking : ""} ${running ? styles.running : ""} ${disabled ? styles.disabled : ""}`}
      fill="none"
      stroke="#171816"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Offset the shoe silhouettes to place the stance centre at x=60. */}
      <g transform={facing === "left" ? "translate(127 0) scale(-1 1)" : "translate(-7 0)"}>
        <g key={`steps-${hopCount}-${facing}`} className={styles.dust}>
          <g className={styles.stepDustFront}><path d="M75 229 q-7 -9 -10 -1 q-8 -4 -9 2 M49 228 l-4 -3 M80 228 l5 -3" /></g>
          <g className={styles.stepDustBack}><path d="M50 229 q-7 -9 -10 -1 q-8 -4 -9 2 M28 228 l-4 -3 M55 228 l5 -3" /></g>
        </g>
        <g key={`landing-${hopCount}`} className={hopCount ? styles.landingDust : styles.hidden}>
          <path d="M44 229 q-6 -11 -12 -3 q-9 -5 -13 3 M80 229 q6 -11 12 -3 q9 -5 13 3 M12 224 l-5 -4 M108 224 l5 -4" />
        </g>
        <g key={`hop-${hopCount}`} className={hopCount ? styles.hop : undefined}>
          <g key={facing} className={styles.turn}>
            <g className={styles.lean}>
              <g className={styles.figure}>
                {/* Back arm: its forward swing accompanies the front leg's retreat. */}
                <g className={`${styles.upper} ${styles.backArm}`}>
                  <path d="M52 77 Q37 79 37 98 L40 130 L52 130 L52 96Z" fill="#173FAA" />
                  <path d="M41 128 L42 142 Q46 148 51 143 L52 129" fill="#F2F0E8" />
                  <path d="M40 124 L53 124" />
                </g>

                <g className={styles.backLeg}>
                  <path d="M48 148 L64 148 L61 190 L47 190Z" fill="#686860" />
                  <g className={styles.backKnee}>
                    <path d="M47 188 L61 188 L60 219 L48 219Z" fill="#686860" />
                    <path d="M48 216 L60 216 L64 221 L73 223 Q77 225 75 229 L47 229Z" fill="#171816" />
                    <path d="M49 229 L75 229" stroke="#F2F0E8" />
                  </g>
                </g>

                <g className={`${styles.upper} ${styles.body}`}>
                  <path d="M51 70 Q64 65 76 78 L80 110 L77 157 Q59 164 39 156 L44 108 L43 83Z" fill="#2457E6" />
                  <path d="M64 78 L69 105 L66 155 M44 150 Q60 157 77 151" />
                  <path d="M57 72 L51 88 L61 94 L65 82" fill="#173FAA" />
                  <path d="M69 73 L77 87 L68 94" fill="#DDE5FA" />
                  <path d="M50 112 L60 114 L59 128 L49 126Z" fill="#173FAA" />
                  <circle cx="69" cy="111" r="1.4" fill="#F2F0E8" stroke="none" />
                  <circle cx="68" cy="131" r="1.4" fill="#F2F0E8" stroke="none" />
                  <path d="M48 77 L75 132" stroke="#171816" strokeWidth="6" />
                  <path d="M48 77 L75 132" stroke="#CBC8BC" strokeWidth="2" />
                  <path d="M67 125 L84 124 L88 145 L67 148Z" fill="#F2F0E8" />
                  <path d="M67 125 L78 136 L85 125 M76 136 L80 136 L80 141 L76 141Z" fill="#CBC8BC" />
                </g>

                <g className={styles.upper}>
                  <g className={styles.head}>
                    <path d="M56 54 L56 75 Q63 82 72 74 L69 54Z" fill="#F2F0E8" />
                    {/* A single visible eye, projecting nose and swept hair establish profile. */}
                    <path d="M48 29 Q48 13 64 13 Q80 13 82 29 L81 39 L89 46 Q90 49 82 50 L82 58 Q78 67 66 65 L55 56 L50 42Z" fill="#F2F0E8" />
                    <path d="M50 44 Q41 29 48 18 Q52 8 65 10 Q80 8 84 22 L82 30 Q72 32 65 23 L61 31 L59 43 L55 46Z" fill="#171816" />
                    <path d="M57 42 Q49 36 49 44 Q49 50 56 51 M53 43 L55 46" fill="#F2F0E8" />
                    <path d="M73 35 L79 36 M78 54 L82 54 M65 59 L70 61" />
                    <ellipse className={styles.yawnMouth} cx="80" cy="55" rx="2.5" ry="3.5" fill="#171816" stroke="none" />
                    <ellipse cx="78" cy="41" rx="1.6" ry="2" fill="#171816" stroke="none" />
                    <path d="M49 20 Q54 15 62 16" stroke="#686860" />
                    <path d="M54 67 Q62 73 73 68 L76 77 Q65 84 53 76Z" fill="#DDE5FA" />
                    <path d="M56 76 L51 99 L61 96 L64 79" fill="#DDE5FA" />
                    <path d="M53 91 L61 89 M54 86 L62 84" stroke="#2457E6" />
                  </g>
                </g>

                <g className={styles.frontLeg}>
                  <path d="M60 151 L75 151 L73 191 L59 191Z" fill="#CBC8BC" />
                  <path d="M65 160 L65 180" stroke="#686860" />
                  <g className={styles.frontKnee}>
                    <path d="M59 188 L73 188 L71 218 L59 218Z" fill="#CBC8BC" />
                    <path d="M59 216 L71 216 L76 222 L85 224 Q89 226 86 230 L58 230Z" fill="#171816" />
                    <path d="M60 228 L86 228" stroke="#F2F0E8" />
                  </g>
                </g>

                <g className={`${styles.upper} ${styles.frontArm}`}>
                  <path d="M64 81 Q72 76 78 86 L78 106 L72 130 L60 127 L65 105Z" fill="#2457E6" />
                  <path d="M61 126 L60 139 Q61 146 66 146 Q72 145 72 138 L72 130" fill="#F2F0E8" />
                  <path d="M61 123 L74 126 M65 140 L65 145" />
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
      <g ref={bubbleRef} className={styles.emote}>
        <path d="M48 -29 L76 -32 L82 -9 L68 -5 L62 3 L61 -5 L47 -7Z" fill="#FAF9F4" />
        <path d="M64 -24 L65 -15 M65 -10 L65 -9" stroke="#2457E6" strokeWidth="3" />
        <path d="M88 -30 L88 -22 M84 -26 L92 -26" stroke="#2457E6" />
      </g>
    </svg>
  );
}
