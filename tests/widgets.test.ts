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

import { PHASES, HUMAN_ONLY, isPhaseEnabled } from "../widgets/lifecycle.ts";
import { phaseEnabled as laetexPhase } from "../widgets/laetex/logic.ts";
import { phaseEnabled as sabPhase } from "../widgets/startabusiness/logic.ts";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { LaetexWidget } from "../widgets/laetex/widget.tsx";
import { StartABusinessWidget } from "../widgets/startabusiness/widget.tsx";

test("lifecycle: merge, deploy, publication are never enabled by a widget", () => {
  assert.deepEqual(HUMAN_ONLY, ["merge", "deploy", "publication"]);
  for (const phase of HUMAN_ONLY) {
    assert.equal(isPhaseEnabled(phase, true), false);
    assert.equal(laetexPhase(base, phase), false);
    assert.equal(
      sabPhase(
        {
          chatgptIdentity: "ready",
          githubConnection: "ready",
          blueprintStatus: "prepared",
          classificationStatus: "verified",
          formationStatus: "ready_for_handoff",
        },
        phase,
      ),
      false,
    );
  }
  assert.equal(PHASES.length, 7);
  assert.equal(isPhaseEnabled("execution", false), false);
  assert.equal(isPhaseEnabled("commit", true), true);
});

test("render: $LæTæX commit button disabled when unauthorized", () => {
  const html = renderToStaticMarkup(
    React.createElement(LaetexWidget, {
      state: { ...base, sourceControlAuthorized: false },
    }),
  );
  assert.match(html, /<button[^>]*disabled=""[^>]*>commit</);
});

test("render: #startabusiness locked without gates", () => {
  const html = renderToStaticMarkup(
    React.createElement(StartABusinessWidget, {
      state: {
        chatgptIdentity: "ready",
        githubConnection: "missing",
        blueprintStatus: "not_started",
        classificationStatus: "unknown",
        formationStatus: "not_ready",
      },
    }),
  );
  assert.match(html, /ACTION MODE LOCKED/);
  assert.match(html, /<button[^>]*disabled=""[^>]*>Prepare blueprint</);
});
