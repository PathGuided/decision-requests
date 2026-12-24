# Prior Art

Work on agents that ask people for help. "Read" means the source, or the part described, was opened. "Abstract" means only the abstract was. The list came from a few targeted searches, not a systematic review.

In those searches we found several studies of **whether and what** an agent should ask, and none that measured **how to present** a request to someone with no context. That is not evidence that none exists.

## Whether to ask

| Source | What it studies | Status |
| --- | --- | --- |
| [Ambig-SWE](https://arxiv.org/abs/2502.13069v3) | Coding agents given underspecified issues, with and without the chance to ask. | Abstract |
| [Ask or Assume?](https://arxiv.org/abs/2603.26233) | Agents that decide when they are unsure enough to ask. | Abstract |
| [Asking What Matters](https://arxiv.org/html/2604.14624) | Which clarifying questions are worth asking on software tasks. | Abstract |

These ask the person who wrote the task, near the start. A decision request often arrives hours later, and the reader may never have seen the task.

## Kinds of interruption

- **[Google Labs, situationally aware agents](https://labs.google/code/experiments/situationally-aware-agents)** (read) separates notifying someone, asking a question, and offering a draft. A decision request is closest to the second, with a draft answer attached.

## Trusting a recommendation

- **[Parasuraman and Manzey, 2010](https://pubmed.ncbi.nlm.nih.gov/21077562/)** (abstract) review complacency and bias when people use automated aids. A format that puts a recommendation first should be tested with wrong recommendations.

## Nearby practice

Incident handoffs, on-call pages and decision records all deal with parts of this problem. We have not reviewed that literature, and it is the most obvious gap in these notes.
