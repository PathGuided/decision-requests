# Field Notes

Observations from PathGuided's own workflow. The records are private, so these numbers cannot be checked from here. They describe one team's work and are not estimates for anyone else's.

## Thirty-one requests

In December 2026 we read the 31 files our agents had written to say that a decision was required. Three of them were older copies kept as backups or archives.

| Observation | Files |
| --- | --- |
| Had a `question` field | 7 of 31 |
| Had a `recommendation` field | 7 of 31 |
| Named the authority needed in a field | 3 of 31 |
| Contained a commit identifier in the first 1,200 characters | 24 of 31 |

The fields became part of the format partway through this period, so older files could not have used them. Some files without a field still made a recommendation in the text.

Reading them showed the same problems again and again:

- **Few were about the product.** Most came from the workflow itself: a review budget that ran out, a record that could not be written, an expired login, or two parts of the process that each waited for the other.
- **The question came late or not at all.** Files opened with branch names, commit identifiers and check numbers.
- **Finished work was mixed with the blocker.** The reader had to work out which parts still needed them.
- **One file held several questions.** Answering one left the status of the others unclear.
- **Old text stayed after the answer.** A settled request still read as open.
- **Some needed no person.** In at least two, the requirements already contained the answer.

## What followed

- The `question` and `recommendation` are separate required fields, so neither can be buried.
- Identifiers are allowed only in `references`.
- Each request holds one question.
- A `decision` that needs no outside authority gets a warning.

Separately, items sent back with "find a recommendation" came back with a workable one after a second look. The operator reported this. We did not count it.
