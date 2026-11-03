export type Stage =
  | "input"
  | "parse"
  | "reason"
  | "compute"
  | "verify"
  | "render"
  | "review"
  | "action"
  | "witness"
  | "return";

export const STAGES: readonly Stage[] = [
  "input",
  "parse",
  "reason",
  "compute",
  "verify",
  "render",
  "review",
  "action",
  "witness",
  "return",
];

export type VerifyState = "unverified" | "failed" | "verified";

export type LaetexAction = "explain" | "derive" | "graph" | "commit";

export type LaetexState = {
  source: string;
  stage: Stage;
  assumptions: string[];
  units?: string;
  verification: VerifyState;
  result?: string;
  sourceControlAuthorized: boolean;
};

export type LaetexWidgetProps = {
  state: LaetexState;
  onAction?: (action: LaetexAction) => void;
};
