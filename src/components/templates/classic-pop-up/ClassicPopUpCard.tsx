"use client";

import type { KeyboardEvent } from "react";
import { useRevealAnimation } from "@/components/animation/useRevealAnimation";
import { DEFAULT_TIMINGS } from "@/components/animation/types";

export interface ClassicPopUpCardContent {
  recipientName: string;
  greeting: string;
  message: string;
  signoff: string;
}

interface ClassicPopUpCardProps {
  content: ClassicPopUpCardContent;
}

/**
 * Physical-card metaphor: a closed cover on the left half of a two-panel
 * card rotates open around the spine (like a real greeting card), revealing
 * a layered paper-cut interior underneath. Covered by `useRevealAnimation`
 * so idle/opening/revealed/replaying/resetting all come from one state.
 */
export function ClassicPopUpCard({ content }: ClassicPopUpCardProps) {
  const { state, isInteractive, prefersReducedMotion, open, replay } =
    useRevealAnimation();

  const isOpen = state === "opening" || state === "revealed";
  const isContentVisible = state === "revealed";

  const transitionMs = prefersReducedMotion
    ? 0
    : state === "replaying"
      ? DEFAULT_TIMINGS.replayingMs
      : DEFAULT_TIMINGS.openingMs;

  const handleCoverActivate = () => {
    if (state === "idle") {
      open();
    }
  };

  const handleCoverKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleCoverActivate();
    }
  };

  return (
    <div
      className={`unwrap-card-settle flex w-full max-w-sm flex-col items-center gap-5 ${
        state === "presenting" ? "" : ""
      }`}
    >
      <div
        className="relative mx-auto aspect-[3/4] w-full max-w-[300px] sm:max-w-[340px]"
        style={{ perspective: "1600px" }}
      >
        {/* Right-hand interior panel: paper-cut pop-up scene + message */}
        <div
          className="absolute inset-0 overflow-hidden rounded-xl bg-[#fbf6ee] shadow-[0_18px_40px_-12px_rgba(0,0,0,0.55)]"
          aria-hidden={!isContentVisible}
        >
          <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-[#e6f2ea] to-[#fbf6ee]" />

          {/* Layered paper-cut tree, built from stacked clip-path shapes for visible depth */}
          <div className="absolute left-1/2 top-[14%] h-[38%] w-[46%] -translate-x-1/2">
            <div
              className="absolute inset-x-[18%] bottom-0 h-[12%] rounded-[2px] bg-[#8a5a3b] shadow-[0_3px_6px_rgba(0,0,0,0.25)]"
              aria-hidden="true"
            />
            {[0, 1, 2].map((layer) => (
              <div
                key={layer}
                className="absolute left-1/2 -translate-x-1/2 bg-[#2f6b4f]"
                style={{
                  bottom: `${10 + layer * 24}%`,
                  width: `${92 - layer * 22}%`,
                  height: "40%",
                  clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
                  boxShadow: "0 6px 10px -4px rgba(0,0,0,0.35)",
                  transform: `translate(-50%, 0) translateZ(${layer * 4}px)`,
                }}
              />
            ))}
            <span
              className="absolute left-1/2 top-[-6%] h-[10%] w-[10%] -translate-x-1/2 rounded-full bg-[#f2c744] shadow-[0_0_10px_2px_rgba(242,199,68,0.7)]"
              aria-hidden="true"
            />
          </div>

          {/* Personalised message, fades in once fully revealed */}
          <div
            className={`absolute inset-x-0 bottom-0 flex h-[46%] flex-col justify-end gap-1 px-5 pb-5 text-center transition-opacity duration-300 ${
              isContentVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            <p className="font-serif text-sm text-[#7a1f2b]">
              {content.greeting}
            </p>
            <p className="text-sm leading-relaxed text-neutral-700">
              {content.message}
            </p>
            <p className="pt-1 font-serif text-sm italic text-neutral-600">
              {content.signoff}
            </p>
          </div>
        </div>

        {/* Left-hand cover: the part that physically opens */}
        <div
          role="button"
          tabIndex={isInteractive ? 0 : -1}
          aria-label={
            state === "idle"
              ? `Open your card for ${content.recipientName}`
              : "Christmas card"
          }
          aria-pressed={isOpen}
          onClick={handleCoverActivate}
          onKeyDown={handleCoverKeyDown}
          className={`absolute inset-y-0 left-0 w-1/2 origin-left rounded-l-xl bg-gradient-to-br from-[#b4232f] to-[#7a1f2b] shadow-[0_18px_40px_-12px_rgba(0,0,0,0.6)] ${
            state === "idle" ? "cursor-pointer" : "cursor-default"
          }`}
          style={{
            transformStyle: "preserve-3d",
            transform: isOpen ? "rotateY(-150deg)" : "rotateY(0deg)",
            transition: `transform ${transitionMs}ms cubic-bezier(0.45, 0, 0.2, 1)`,
            backfaceVisibility: "hidden",
          }}
        >
          <div className="flex h-full flex-col items-center justify-center gap-3 px-4 text-center">
            <svg viewBox="0 0 60 60" className="h-16 w-16 text-[#f2c744]" fill="currentColor" aria-hidden="true">
              <path d="M30 4 L37 24 L58 24 L41 36 L47 56 L30 44 L13 56 L19 36 L2 24 L23 24 Z" />
            </svg>
            <p className="font-serif text-base text-white">
              Merry Christmas
            </p>
            {state === "idle" && (
              <p className="text-xs uppercase tracking-[0.18em] text-white/70">
                Tap to open
              </p>
            )}
          </div>
          {/* Spine shadow, sells the thickness of the paper */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 right-0 w-2 bg-black/25"
          />
        </div>
      </div>

      {isContentVisible && (
        <button
          type="button"
          onClick={replay}
          className="rounded-full border border-white/30 bg-white/10 px-5 py-2 text-sm text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Replay
        </button>
      )}
    </div>
  );
}
