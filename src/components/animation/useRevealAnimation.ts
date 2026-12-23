"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/motion/usePrefersReducedMotion";
import {
  DEFAULT_TIMINGS,
  OPENABLE_STATES,
  REDUCED_MOTION_TIMINGS,
  REPLAYABLE_STATES,
  type RevealState,
  type RevealTimings,
} from "./types";

export interface RevealAnimationController {
  state: RevealState;
  /** True only in `idle`/`revealed` - the states where a tap does something. */
  isInteractive: boolean;
  prefersReducedMotion: boolean;
  /** Trigger the open transition. No-op while not in an openable state. */
  open: () => void;
  /** Trigger the replay transition. No-op while not in a replayable state. */
  replay: () => void;
}

/**
 * Drives the shared `RevealState` state machine for one template instance.
 *
 * - Holds exactly one state at a time (see types.ts) rather than a set of
 *   booleans that could disagree with each other.
 * - A pending-transition ref guards every call to `open`/`replay` so rapid
 *   repeated taps can't fire a second transition mid-animation.
 * - Auto-advances through the timed states (`presenting`, `opening`,
 *   `replaying`, `resetting`) using timers that are cleared on unmount and
 *   shortened to ~0ms under `prefers-reduced-motion`, so the state machine
 *   and the CSS it drives never fall out of sync.
 */
export function useRevealAnimation(
  timings: RevealTimings = DEFAULT_TIMINGS
): RevealAnimationController {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [state, setState] = useState<RevealState>("presenting");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeTimings = prefersReducedMotion ? REDUCED_MOTION_TIMINGS : timings;

  const clearPendingTransition = useCallback(() => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const advanceAfter = useCallback(
    (ms: number, next: RevealState) => {
      clearPendingTransition();
      timeoutRef.current = setTimeout(() => {
        timeoutRef.current = null;
        setState(next);
      }, ms);
    },
    [clearPendingTransition]
  );

  // Entrance animation on mount: presenting -> idle.
  useEffect(() => {
    advanceAfter(activeTimings.presentingMs, "idle");
    return clearPendingTransition;
    // Only re-run if the reduced-motion preference flips mid-presentation;
    // state/timings changes afterwards are driven by open()/replay() below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReducedMotion]);

  const open = useCallback(() => {
    if (!OPENABLE_STATES.has(state) || timeoutRef.current !== null) {
      return;
    }
    setState("opening");
    advanceAfter(activeTimings.openingMs, "revealed");
  }, [state, activeTimings.openingMs, advanceAfter]);

  const replay = useCallback(() => {
    if (!REPLAYABLE_STATES.has(state) || timeoutRef.current !== null) {
      return;
    }
    setState("replaying");
    advanceAfter(activeTimings.replayingMs, "resetting");
  }, [state, activeTimings.replayingMs, advanceAfter]);

  // resetting -> idle is always a fixed, short beat (never reduced to a
  // point where a screen reader announcement or layout change could be
  // missed), then the card is ready to be re-opened.
  useEffect(() => {
    if (state !== "resetting") {
      return;
    }
    advanceAfter(activeTimings.resettingMs, "idle");
  }, [state, activeTimings.resettingMs, advanceAfter]);

  useEffect(() => clearPendingTransition, [clearPendingTransition]);

  return {
    state,
    isInteractive: OPENABLE_STATES.has(state) || REPLAYABLE_STATES.has(state),
    prefersReducedMotion,
    open,
    replay,
  };
}
