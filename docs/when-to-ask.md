# When to Ask

The best decision request is often none. These notes come from running coding agents without a person watching.

## Settle it, unless it needs authority

In the conversations we studied, the operator's reply to a surfaced decision was almost always "what do you recommend?", followed by "go with that". The operator puts it at more than 90% of cases. That is their report, not a count.

So the investigation a person would ask for is the agent's own work:

1. **State the question.** Say what each plausible answer would change, and what work depends on it.
2. **Check authority.** If any acceptable option needs none, the decision is the agent's.
3. **Investigate.** Who uses the result and what they need. What the project already does in nearby cases. What established practice says. What being wrong would cost.
4. **Compare** the leading option with the strongest real alternative.
5. **Choose.** Prefer the option that meets an explicit requirement and protects data and security. After that, prefer the one that serves the outcome, matches precedent, and is cheap to correct.
6. **Record it**, and continue.

"No recommendation" is not a result. If the agent cannot choose, it should name the fact that would decide the matter and go and get it. If the fact is out of reach, it should take the option that is cheapest to correct and say what would prove it wrong.

## What does need a person

A short closed list works better than "ask when unsure":

| Authority | Example |
| --- | --- |
| `deployment` | Releasing to production. |
| `publication` | Making something public, or merging beyond the request. |
| `shared-service` | Changing a live or shared system. |
| `credentials` | A missing or expired login. |
| `paid-service` | Spending money. |
| `retained-data` | Destroying data that someone may still need. |
| `operator-instruction` | An explicit instruction or pause from the person in charge. |
| `budget` | A time, cost or review limit that is used up. |
| `merge-protection` | A repository rule that requires a person. |
| `scope` | Work the request did not authorize. |

Accepting a security risk is not on the list, because a safer option that needs no permission usually exists. The agent should take it.

## A record of a decision the agent made

A person can correct a decision later if they can find it. Each record needs:

- the question, and the work that depended on it;
- the sources read, and what each established;
- the options, with the cost of each;
- the choice, and the fact that decided it;
- **revisit when**: the observation that would show the choice was wrong.

[`examples/needless-question/after.md`](../examples/needless-question/after.md) shows two short ones.

## The cost of each mistake

Asking too much costs attention. The person answers without reading, and then a request that matters gets the same quick reply. Asking too little costs a correction, or worse where nothing can be undone. That is why the list above is about authority and permanence, and not about how unsure the agent feels.
