# $LæTæX agentic widget

Contract (`types.ts`), surface (`widget.tsx`) and gate logic (`logic.ts`) for the $LæTæX mathematical widget. Full definition: [docs/agentic-widgets/LAETEX.md](../../docs/agentic-widgets/LAETEX.md).

## Invariant

**If it only renders math, it is LaTeX. If it understands, computes, verifies, acts, and returns evidence, it is $LæTæX.**

- Informational actions (`explain`, `derive`, `graph`) only need input.
- `commit` is executable: enabled only when source control is authorized AND the result is verified. It never implies merge, deploy or publication.
- Assumptions, units and verification state are always shown.

Many agents. One principal. Context may propagate; authority does not.
