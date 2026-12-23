/**
 * Shared state machine for every "closed surprise -> opened surprise"
 * template (pop-up cards today, the Christmas Present and future template
 * families later). A single template component owns one of these states at
 * a time; there is no second boolean/flag that can disagree with it.
 *
 * idle        - closed and waiting for the recipient to interact.
 * presenting  - one-time entrance animation as the scene settles in.
 * opening     - the open interaction has been triggered; cover/lid motion
 *               is playing. Input is locked out until this finishes.
 * revealed    - fully open; the personalised content is accessible.
 * replaying   - the recipient asked to replay; a closing motion plays.
 * resetting   - internal content is cleared after replaying, immediately
 *               before returning to `idle` so a re-open starts clean.
 */
export type RevealState =
  | "idle"
  | "presenting"
  | "opening"
  | "revealed"
  | "replaying"
  | "resetting";

export interface RevealTimings {
  /** Entrance animation, idle state settling into view. */
  presentingMs: number;
  /** Cover/lid opening motion. */
  openingMs: number;
  /** Closing motion played on replay, before the reset clears content. */
  replayingMs: number;
  /** Brief content-clear beat between replaying and idle. */
  resettingMs: number;
}

export const DEFAULT_TIMINGS: RevealTimings = {
  presentingMs: 700,
  openingMs: 900,
  replayingMs: 600,
  resettingMs: 120,
};

/** Reduced-motion timings: instant enough to feel like a cut, not a tween. */
export const REDUCED_MOTION_TIMINGS: RevealTimings = {
  presentingMs: 0,
  openingMs: 0,
  replayingMs: 0,
  resettingMs: 0,
};

/** States where the "open" interaction is allowed to fire. */
export const OPENABLE_STATES: ReadonlySet<RevealState> = new Set(["idle"]);
/** States where "replay" is allowed to fire. */
export const REPLAYABLE_STATES: ReadonlySet<RevealState> = new Set([
  "revealed",
]);
