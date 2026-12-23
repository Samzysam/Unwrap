import type { ReactNode } from "react";
import { Snowfall } from "./Snowfall";

interface ChristmasSceneProps {
  children: ReactNode;
}

/**
 * The shared Christmas environment every template sits inside: night sky,
 * a distant tree line, a couple of warm-lit windows, a faint Santa
 * silhouette, and snowfall - foreground/midground/background separated by
 * z-index so the composition reads as one designed scene, not a stack of
 * unrelated effects. The card/present passed as `children` is always the
 * brightest, highest-contrast element so it stays the focal point.
 */
export function ChristmasScene({ children }: ChristmasSceneProps) {
  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden bg-[#0b1026]">
      {/* Background: night sky gradient with a warm horizon glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 60% at 50% 100%, #3a2a3f 0%, #1c1538 35%, #0b1026 70%)",
        }}
      />

      {/* Background: a few faint, far-away stars */}
      <div aria-hidden="true" className="absolute inset-0 opacity-70">
        {[
          [8, 12],
          [22, 6],
          [34, 18],
          [61, 9],
          [78, 15],
          [90, 22],
          [48, 24],
        ].map(([left, top], i) => (
          <span
            key={i}
            className="absolute h-[2px] w-[2px] rounded-full bg-white/80"
            style={{ left: `${left}%`, top: `${top}%` }}
          />
        ))}
      </div>

      {/* Midground: a faint, subtle Santa-and-sleigh silhouette, far off */}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 40"
        className="absolute left-[8%] top-[14%] w-32 opacity-25 sm:w-40"
        fill="#0b1026"
      >
        <path d="M0 30 q10 -4 20 -1 l6 -8 q3 -3 6 -1 l10 7 l30 -2 q4 -5 9 -2 l14 9 q10 1 10 5 z" />
        <circle cx="150" cy="18" r="3" />
        <circle cx="162" cy="16" r="3" />
        <circle cx="174" cy="15" r="3" />
      </svg>

      {/* Midground: warm-lit cabin windows, the only strong warm light source */}
      <div
        aria-hidden="true"
        className="unwrap-window-glow absolute bottom-[26%] left-1/2 flex -translate-x-1/2 gap-3 opacity-80 sm:bottom-[22%]"
      >
        <span className="h-3 w-3 rounded-[2px] bg-amber-300 shadow-[0_0_18px_6px_rgba(252,211,77,0.45)]" />
        <span className="h-3 w-3 rounded-[2px] bg-amber-300 shadow-[0_0_18px_6px_rgba(252,211,77,0.45)]" />
      </div>

      {/* Foreground: a restrained tree line, closest to the viewer */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 90"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-28 w-full text-[#070a1a] sm:h-36"
        fill="currentColor"
      >
        <path d="M0 90 L0 60 L18 60 L24 40 L14 40 L28 18 L18 18 L34 0 L50 18 L40 18 L54 40 L44 40 L50 60 L68 60 L68 90 Z" />
        <path d="M70 90 L70 68 L84 68 L90 50 L82 50 L94 30 L86 30 L98 10 L110 30 L102 30 L114 50 L106 50 L112 68 L128 68 L128 90 Z" />
        <path d="M300 90 L300 66 L314 66 L320 46 L310 46 L324 24 L314 24 L330 4 L346 24 L336 24 L350 46 L340 46 L346 66 L364 66 L364 90 Z" />
        <path d="M360 90 L360 70 L372 70 L377 54 L370 54 L380 36 L373 36 L384 18 L396 36 L389 36 L399 54 L392 54 L397 70 L400 70 L400 90 Z" />
        <rect x="0" y="82" width="400" height="8" />
      </svg>

      <Snowfall />

      {/* The card/present always renders above the environment */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 py-10">
        {children}
      </div>
    </div>
  );
}
