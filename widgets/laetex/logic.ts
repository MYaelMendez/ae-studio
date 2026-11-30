import { isPhaseEnabled, type Phase } from "../lifecycle.ts";
import type { LaetexAction, LaetexState } from "./types.ts";

/** Informational actions never need a gate; `commit` needs verified result + authorization. */
export function isActionEnabled(
  state: LaetexState,
  action: LaetexAction,
): boolean {
  if (action === "commit") {
    return (
      state.sourceControlAuthorized &&
      state.verification === "verified" &&
      Boolean(state.result)
    );
  }
  return state.source.trim().length > 0;
}

export function phaseEnabled(state: LaetexState, phase: Phase): boolean {
  return isPhaseEnabled(
    phase,
    state.sourceControlAuthorized && state.verification === "verified",
  );
}
