import test from "node:test";
import assert from "node:assert/strict";
import { isActionEnabled } from "../widgets/laetex/logic.ts";
import { STAGES } from "../widgets/laetex/types.ts";
import type { LaetexState } from "../widgets/laetex/types.ts";
import { isActionMode } from "../widgets/startabusiness/logic.ts";
import type { StartABusinessState } from "../widgets/startabusiness/types.ts";

const base: LaetexState = {
  source: "\\int_0^1 x^2\\,dx",
  stage: "verify",
  assumptions: [],
  verification: "verified",
  result: "1/3",
  sourceControlAuthorized: true,
};

test("$LæTæX: commit needs authorization and verified result", () => {
  assert.equal(isActionEnabled(base, "commit"), true);
  assert.equal(isActionEnabled({ ...base, sourceControlAuthorized: false }, "commit"), false);
  assert.equal(isActionEnabled({ ...base, verification: "unverified" }, "commit"), false);
  assert.equal(isActionEnabled({ ...base, result: undefined }, "commit"), false);
});

test("$LæTæX: informational actions only need input", () => {
  const s = { ...base, sourceControlAuthorized: false, verification: "unverified" as const };
  assert.equal(isActionEnabled(s, "explain"), true);
  assert.equal(isActionEnabled({ ...s, source: " " }, "explain"), false);
});

test("$LæTæX: lifecycle is canonical", () => {
  assert.equal(STAGES[0], "input");
  assert.equal(STAGES[STAGES.length - 1], "return");
  assert.equal(STAGES.length, 10);
});

test("#startabusiness: action mode requires both gates", () => {
  const s: StartABusinessState = {
    chatgptIdentity: "ready",
    githubConnection: "ready",
    blueprintStatus: "not_started",
    classificationStatus: "unknown",
    formationStatus: "not_ready",
  };
  assert.equal(isActionMode(s), true);
  assert.equal(isActionMode({ ...s, githubConnection: "pending" }), false);
  assert.equal(isActionMode({ ...s, chatgptIdentity: "missing" }), false);
});
