# Provenance

The first contents were adapted on 2026-12-24 from PathGuided's private agent tooling repository, at revision `c774ba6640c3345beea261335c7252387323e88a`. That repository is still where the workflow runs. This one is a copy for study, and the two will drift.

| Here | Adapted from | What changed |
| --- | --- | --- |
| `src/request.mjs`, `schema/` | `scripts/spec-observe/stop-evaluator.mjs` | The stop classes and most text limits are unchanged. The authority list comes from `open-asks.mjs`, with two workflow-specific entries merged into `scope`. The content rules are rewritten. `if_unanswered`, `unknowns` and `references` are new. |
| `src/open-questions.mjs` | `scripts/spec-observe/open-asks.mjs` | Only the heading scan. Checks tied to the private package layout are left out. |
| `src/render.mjs`, `src/cli.mjs` | None | New here. |
| `docs/when-to-ask.md` | `skills/spec-work-tour/references/standalone-engineering-decisions.md` | Rewritten for readers outside the private workflow. |
| `docs/field-notes.md` | A reading of 31 internal records, December 2026 | Totals and patterns only. Names of projects and packages are removed. |
| `examples/` | None | Invented for this repository. |

**Not included:** the model prompt that writes these requests in the private workflow, real requests, transcripts and any graders. Real requests describe private products.
