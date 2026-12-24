# Examples

Everything here is invented. No product, customer or number is real.

**[`orphaned-orders/`](orphaned-orders/) needs a person.** Deleting stored financial records is not an agent's call.

- [`before.md`](orphaned-orders/before.md) is written for the agent that wrote it. The reader has to know what step 4, EV-6, RF-3, INV-2 and AC-5 are, and it recommends nothing.
- [`request.json`](orphaned-orders/request.json) asks the same thing of someone who has never seen the work.

**[`needless-question/`](needless-question/) does not.** The answers were already in the project.

- [`before.md`](needless-question/before.md) leaves two questions for someone else.
- [`after.md`](needless-question/after.md) shows what the agent should have done: look, choose, and record why.

```sh
node src/cli.mjs show examples/orphaned-orders/request.json
node src/cli.mjs scan examples/needless-question/before.md   # exits 1
node src/cli.mjs scan examples/needless-question/after.md
```
