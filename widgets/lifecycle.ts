export type Phase =
  | "draft"
  | "review"
  | "execution"
  | "commit"
  | "merge"
  | "deploy"
  | "publication";

export const PHASES: readonly Phase[] = [
  "draft",
  "review",
  "execution",
  "commit",
  "merge",
  "deploy",
  "publication",
];

/** Phases that only the human principal may authorize; never enabled by a widget. */
export const HUMAN_ONLY: readonly Phase[] = ["merge", "deploy", "publication"];

export function isPhaseEnabled(phase: Phase, gatesReady: boolean): boolean {
  if (HUMAN_ONLY.includes(phase)) return false;
  if (phase === "draft" || phase === "review") return true;
  return gatesReady;
}
