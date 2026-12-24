# Decision Requests (`@pathguided/decision-requests`)

A format, a checker and working notes for the moment a coding agent **needs a person to decide something**. Built by [PathGuided](https://pathguided.com).

An agent that has worked alone for an hour knows its branch names, check numbers and failed attempts. The person it interrupts may be following ten streams of work and remember none of that. A message such as "EV-6 blocked on INV-2, please advise" is accurate and useless. The person has to rebuild the context before they can even see what is being asked.

| When a request... | The checker... |
| --- | --- |
| Asks a question but recommends nothing | Rejects it. The agent should do that work first. |
| Offers one option, or marks none as recommended | Rejects it. |
| Leaves out whether a choice can be undone | Rejects it. "Not known" is allowed, but it must be said. |
| Puts file paths, commands or commit identifiers in the text | Asks for an explanation there and a link in the references. |
| Needs no permission the agent lacks | Warns that the agent could probably settle it alone. |

> **Status: research in progress.** The format will change. It comes from reading requests that were hard to answer. We have not shown that people decide better with it. Use anything here that helps you. We make no promise of support or stability.

**Contents**
- [Try It](#try-it)
- [The Same Question, Twice](#the-same-question-twice)
- [First, Should It Be Asked?](#first-should-it-be-asked)
- [What We Know and What We Don't](#what-we-know-and-what-we-dont)
- [How It Fits With Other Work](#how-it-fits-with-other-work)
- [Documentation Map](#documentation-map)

---

## Try It

Requires Node.js `>= 22.19.0`. There is nothing to install and no API key to set.

### 1. Run the `$0` offline demo

It shows one question written badly, the same question written for a stranger, and a question that nobody needed to be asked.

```sh
git clone https://github.com/PathGuided/decision-requests.git
cd decision-requests
npm run demo
```

### 2. Check a request of your own

Copy [`examples/orphaned-orders/request.json`](examples/orphaned-orders/request.json), edit it, and check it:

```sh
node src/cli.mjs check path/to/request.json   # lists problems; exits 1 if it is not ready to send
node src/cli.mjs show path/to/request.json    # the request as a person would read it
```

### 3. Find questions nobody raised

Agents often end a plan with "Open questions" and carry on. This finds those headings in Markdown:

```sh
node src/cli.mjs scan path/to/plan.md         # exits 1 if it finds any
```

---

## The Same Question, Twice

Both versions are invented. The first is the kind of message an agent writes for itself:

> **Decision required: orphan rows block step 4 gate.** Migration fails with a not-null violation on 1,204 rows. INV-2 requires `customer_id` on every order, and AC-5 depends on it. Options are to delete the rows, to backfill, or to relax INV-2. Please advise.

The second asks the same thing:

> **Keep or delete 1,204 old orders that have no customer?**
>
> **Recommendation:** Keep them. Attach all 1,204 to one customer named "Unknown (2023 import)" and add the rule.
>
> | Choice | What happens | Can it be undone? |
> | --- | --- | --- |
> | **Keep them** (recommended) | The change can finish today. Reports by customer will show one large "Unknown" entry. | Yes |
> | Delete them | Reports stay clean. Totals for 2023 fall by 38,150 dollars. | No |
> | Apply the rule to new orders only | No old data changes. Staff still cannot find these orders by customer. | Yes |
>
> **If nobody replies:** The change stays unfinished. No data is at risk, and other work continues.

The full request also says what the work is, what happened, and why it needs a person. The [format guide](docs/request-format.md) covers every field.

---

## First, Should It Be Asked?

A well-written interruption is still an interruption. In our own work, the reply to a surfaced decision was almost always "what do you recommend?" and then "go with that". An agent that can answer the first question rarely needs to ask the second.

Our working rule is that an agent settles a decision itself unless every acceptable option needs something it cannot give itself: permission to deploy, spend money, use a credential, destroy data someone may need, or go beyond the request. It records the choice, the reason, and what would show the choice was wrong. [When to ask](docs/when-to-ask.md) has the full list.

---

## What We Know and What We Don't

**Observed.** We read 31 requests written by our own agents:

- 7 had a field for the recommendation.
- 24 had a commit identifier near the top.
- Most were about the workflow's own bookkeeping and not about the product.

These are private records of one team's work and cannot be checked from this repository. See the [field notes](docs/field-notes.md).

**Not known.**

- Whether people with no context decide faster or better with this format.
- Whether putting the recommendation first makes people accept a wrong one.
- Which fields people read, and which could go.
- What changes when ten requests are waiting instead of one.

**A clean check is not a good request.** The checker reads structure and wording. It cannot tell you that a fact is false, that the recommendation is wrong, or that a private abbreviation remains. The [open questions](docs/open-questions.md) describe what it would take to find out more. No study is under way here.

---

## How It Fits With Other Work

- **Research on clarifying questions** mostly studies whether an agent should ask, near the start of a task. This repository is about a request that arrives in the middle of the work, for someone who may not have seen it. See [prior art](docs/prior-art.md).
- **Notification tools** deliver a message. This format is about what the message says.
- **[Modulator](https://github.com/PathGuided/modulator)** steers an agent while it works.
- **[Spec Writing](https://github.com/PathGuided/spec-writing)** and **[Verification Planning](https://github.com/PathGuided/verification-planning)** cover what to build and how to check it. A clearer spec should leave fewer questions to ask.

---

## Documentation Map

| Guide | What it covers |
| --- | --- |
| **[Request Format](docs/request-format.md)** | Every field, the five kinds of stop, and what the checker reports. |
| **[When to Ask](docs/when-to-ask.md)** | Settling a decision without a person, the list of things that need one, and how to record a choice. |
| **[Field Notes](docs/field-notes.md)** | What 31 real requests got wrong, and what changed because of it. |
| **[Open Questions](docs/open-questions.md)** | What a future comparison could ask, and how to keep it fair. |
| **[Prior Art](docs/prior-art.md)** | Research on when agents should ask, with reading status. |
| **[Examples](examples/README.md)** | An invented request that needs a person, and one that does not. |
| **[Provenance](PROVENANCE.md)** | Where the first contents came from, what changed, and what was left out. |

## Development

```sh
npm test      # Checker, content rules, open-question scan and schema tests
npm run demo  # Offline walkthrough of the examples
```

## License

[Apache-2.0](LICENSE).
