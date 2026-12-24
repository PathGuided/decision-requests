# Decision required: orphan rows block step 4 gate

Status: **blocked**. Branch `spec-order-ownership` at `4be19c07`, base `d20f6a3e`.

| Item | State |
| --- | --- |
| Steps 1-3 | accepted, reviewed |
| EV-6 | fail, exit 1 |
| EV-7 | not run |
| Review budget | 1 of 2 used |

`mix ecto.migrate` fails in `priv/repo/migrations/20260412_orders_customer_not_null.exs` with a not-null violation on 1,204 rows. RF-3 records the earlier attempt. The invariant in the spec requires `customer_id` on every order (INV-2), and AC-5 depends on it. The rows predate the import rewrite.

Options are to delete the rows, to backfill, or to relax INV-2. Please advise how to proceed.
