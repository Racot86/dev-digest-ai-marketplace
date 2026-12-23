---
type: llm
focus: { source: file, path: specs/clear-completed.md }
---

PASS if the document specifies behaviour only: acceptance criteria written as "shall" statements with
AC ids, covering confirmation, permanent removal and the disabled state.
FAIL if it prescribes the implementation (source file paths, component or function names, code,
libraries, database or framework choices) or adds features outside the request, such as undo.
