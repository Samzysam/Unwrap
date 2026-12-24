import type { CSSProperties } from "react";

interface Flake {
  leftPct: number;
  sizePx: number;
  durationS: number;
  delayS: number;
  opacity: number;
  driftPx: number;
}

// Fixed, hand-varied parameters rather than Math.random(): gives natural
// variation in size/speed/depth/drift without any risk of a server-render
// vs. client-render mismatch (a real concern with random values generated
// during render in a server-rendered Next.js tree).
const FLAKES: readonly Flake[] = [
  { leftPct: 3, sizePx: 4, durationS: 11, delayS: 0, opacity: 0.55, driftPx: 18 },
  { leftPct: 9, sizePx: 7, durationS: 14, delayS: 2.1, opacity: 0.8, driftPx: -24 },
  { leftPct: 16, sizePx: 3, durationS: 9, delayS: 0.6, opacity: 0.45, driftPx: 10 },
  { leftPct: 23, sizePx: 6, durationS: 13, delayS: 3.4, opacity: 0.7, driftPx: -16 },
  { leftPct: 30, sizePx: 5, durationS: 10, delayS: 1.2, opacity: 0.6, driftPx: 20 },
  { leftPct: 38, sizePx: 8, durationS: 16, delayS: 4.5, opacity: 0.85, driftPx: -30 },
  { leftPct: 45, sizePx: 4, durationS: 12, delayS: 0.2, opacity: 0.5, driftPx: 14 },
  { leftPct: 52, sizePx: 6, durationS: 15, delayS: 2.8, opacity: 0.75, driftPx: -18 },
  { leftPct: 59, sizePx: 3, durationS: 9.5, delayS: 1.7, opacity: 0.4, driftPx: 12 },
  { leftPct: 66, sizePx: 7, durationS: 13.5, delayS: 3.9, opacity: 0.8, driftPx: -22 },
  { leftPct: 73, sizePx: 5, durationS: 11.5, delayS: 0.9, opacity: 0.6, driftPx: 16 },
  { leftPct: 80, sizePx: 4, durationS: 10.5, delayS: 2.4, opacity: 0.5, driftPx: -14 },
  { leftPct: 87, sizePx: 8, durationS: 17, delayS: 4.1, opacity: 0.9, driftPx: 28 },
  { leftPct: 94, sizePx: 3, durationS: 9, delayS: 1.4, opacity: 0.45, driftPx: -10 },
  { leftPct: 12, sizePx: 5, durationS: 14.5, delayS: 5.2, opacity: 0.65, driftPx: 22 },
  { leftPct: 68, sizePx: 4, durationS: 12.5, delayS: 5.8, opacity: 0.55, driftPx: -12 },
];

/**
 * Natural-feeling snowfall built from CSS transforms only (no canvas, no
 * per-frame JS). Purely decorative, so it's hidden from assistive tech;
 * `prefers-reduced-motion` freezes it via the rule in globals.css.
 */
export function Snowfall() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {FLAKES.map((flake, index) => {
        const style: CSSProperties & Record<`--${string}`, string> = {
          "--left": `${flake.leftPct}%`,
          "--size": `${flake.sizePx}px`,
          "--duration": `${flake.durationS}s`,
          "--delay": `${flake.delayS}s`,
          "--opacity": `${flake.opacity}`,
          "--drift-start": "0px",
          "--drift-end": `${flake.driftPx}px`,
        };
        return <span key={index} className="unwrap-snowflake" style={style} />;
      })}
    </div>
  );
}
