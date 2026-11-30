import React from "react";
import { isActionEnabled } from "./logic.ts";
import type { LaetexAction, LaetexWidgetProps } from "./types.ts";

const actions: LaetexAction[] = ["explain", "derive", "graph", "commit"];

export function LaetexWidget({ state, onAction }: LaetexWidgetProps) {
  return (
    <section aria-label="$LæTæX agentic widget" style={{ display: "grid", gap: 12 }}>
      <header>
        <strong>$LæTæX 🤖</strong> · Agentic Mathematical Notation
      </header>
      <code>{state.source || "no input yet"}</code>
      <div>Stage · {state.stage}</div>
      <div>Units · {state.units ?? "unspecified"}</div>
      <div>
        Assumptions · {state.assumptions.length ? state.assumptions.join("; ") : "none declared"}
      </div>
      <div>Verification · {state.verification}</div>
      <div>Result · {state.result ?? "not computed"}</div>
      <div style={{ display: "flex", gap: 8 }}>
        {actions.map((action) => {
          const enabled = isActionEnabled(state, action);
          return (
            <button
              key={action}
              type="button"
              disabled={!enabled}
              aria-disabled={!enabled}
              onClick={() => enabled && onAction?.(action)}
            >
              {action}
            </button>
          );
        })}
      </div>
      <footer>
        ❤️ Return value to the human · commit ≠ merge ≠ deploy ≠ publication
      </footer>
    </section>
  );
}
