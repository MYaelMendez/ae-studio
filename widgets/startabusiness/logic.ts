import { isPhaseEnabled, type Phase } from "../lifecycle.ts";
import type { StartABusinessState } from "./types.ts";

/** Repository actions need both ChatGPT identity and GitHub connection. */
export function isActionMode(state: StartABusinessState): boolean {
  return state.chatgptIdentity === "ready" && state.githubConnection === "ready";
}

export function phaseEnabled(state: StartABusinessState, phase: Phase): boolean {
  return isPhaseEnabled(phase, isActionMode(state));
}
