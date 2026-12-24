# Plan: export button

The invoice page gets an Export button that downloads last month's invoices.

## Decisions made

**File name: use the month number, `invoices-2026-04.csv`.** The two existing exports already use this form, and it sorts correctly. The alternative was the month name, which reads better but sorts badly. Revisit if the exports are ever translated.

**No invoices: keep the button and download a file with only the header row.** The payments export does this today, and a finance import accepts it. The alternative was to disable the button, which hides why nothing happens. Revisit if people report the empty file as a fault.
