---
type: llm
focus: { source: file, path: specs/clear-completed.md }
---

PASS if the document specifies behaviour: acceptance criteria written as "shall" statements with AC ids
covering confirmation, permanent removal and the disabled state. Logical module names, contract shapes
(field lists) and sequence diagrams are part of this spec format and are allowed.
FAIL if it contains source code, source file paths, names of UI components or functions in code, or picks
a specific library, framework or database product, or adds a user-facing feature that was not requested
(such as undo).
