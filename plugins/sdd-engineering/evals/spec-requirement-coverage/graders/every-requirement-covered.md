---
type: llm
focus: { source: file, path: specs/clear-completed.md }
---

PASS if the "Requirement coverage" table lists all four requested requirements (remove completed tasks
after confirmation, no restore, disabled when nothing is completed, keyboard operable) and each row names at
least one AC id that exists in the document.
FAIL if a requirement is missing from the table or a row has no AC id.
