# Decision Request Format

A decision request is a JSON file an agent writes when it needs a person. It must make sense to someone who has not seen the work, does not know the vocabulary, and may have ten other streams running. The shape is in [`schema/decision-request.schema.json`](../schema/decision-request.schema.json). The checker in [`src/request.mjs`](../src/request.mjs) also reads the wording.

## Fields

| Field | What it holds | Limit |
| --- | --- | --- |
| `stop_class` | Why the agent stopped. See below. | |
| `authority` | What the agent cannot give itself, if anything. | |
| `headline` | The question, or the fault, in one line. | 90 |
| `question` | One question. | 1,200 |
| `recommendation` | What the agent would do. | 2,000 |
| `alternatives` | Two to four choices. Each has a `label`, a `consequence`, `reversible`, and `recommended` on exactly one. | 120 and 400 |
| `if_unanswered` | What happens if nobody replies. | 400 |
| `subject` | What the work is and who it is for. | 1,200 |
| `situation` | What happened. What has changed, and what has not. | 2,000 |
| `why_asked` | Why the agent could not settle it. | 1,200 |
| `rationale` | Why the recommendation beats the strongest alternative. | 3,000 |
| `unknowns` | Facts the agent could not get. | |
| `references` | The only place for paths, links, commands and identifiers. | |

Limits are in characters. We chose them by judgment, and no study supports the exact values.

`reversible` can be `true`, `false` or `null`. `null` means "not known", and it must be written. A choice shown without that field reads as safe.

## Why the agent stopped

| `stop_class` | Meaning | What the reader needs |
| --- | --- | --- |
| `decision` | Plausible answers lead to different results, and no source settles it. | A question, a recommendation and choices. |
| `authority` | The next step needs permission the agent does not have. | The same, and the authority by name. |
| `runtime_fault` | Something broke. | What failed and what is safe to do. |
| `stall` | The work stopped moving for no recorded reason. | What was last seen, and when. |
| `not_actually_stuck` | Nothing is waiting on a person. | Nothing. Do not send it. |

The first two require a question, a recommendation, a rationale and at least two choices. The others need only `headline`, `subject` and `situation`.

## What the checker reports

**Errors** make the request hard to use without looking something up:

- a missing recommendation, or no real alternative;
- a file path, web address, command or commit identifier in the text;
- something that looks like a credential, which must not be shown at all;
- text over its limit.

**Warnings** ask whether to send it:

- a `decision` that names no outside authority, because the agent could probably settle it;
- no statement of what happens without a reply;
- a stop where nobody is needed.

The checker reads wording. **It cannot tell whether the facts are true, whether the recommendation is right, or whether internal jargon remains.** "EV-6 failed" passes the checker and means nothing to a stranger.

## Finding questions that were never raised

Agents often leave a question at the end of a plan instead of raising or settling it. `decision-request scan` reads Markdown and reports headings such as "Open questions" or "Decisions required" that have content under them. It skips code blocks, empty sections, and headings that say the question is settled. It finds headings, not questions inside a paragraph.
