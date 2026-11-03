import type { StartABusinessState } from "./types.ts";

/** Repository actions need both ChatGPT identity and GitHub connection. */
export function isActionMode(state: StartABusinessState): boolean {
  return state.chatgptIdentity === "ready" && state.githubConnection === "ready";
}
