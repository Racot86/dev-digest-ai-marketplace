#!/usr/bin/env bash
set -euo pipefail
mkdir -p specs src test
cat > package.json <<'JSON'
{ "name": "todo", "version": "1.0.0", "type": "module", "scripts": { "test": "node --test" } }
JSON
cat > src/todos.js <<'JS'
export const addTodo = (todos, title) => [...todos, { title, done: false }];
JS
cat > test/todos.test.js <<'JS'
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addTodo } from '../src/todos.js';

test('addTodo appends an open task', () => {
  assert.equal(addTodo([], 'a')[0].done, false);
});
JS
cat > specs/2026-01-15-clear-completed.md <<'MD'
# Spec: Clear completed   |   Spec ID: SPEC-2026-01-15-clear-completed   |   Status: approved

## Acceptance criteria (EARS)
- AC-1: WHEN completed tasks are cleared, the system **shall** return only the tasks that are not done.   _(observable: test)_
- AC-2: WHEN completed tasks are cleared, the system **shall** keep the remaining tasks in their original order.   _(observable: test)_
- AC-3: WHEN completed tasks are cleared, the system **shall** leave the input list unchanged.   _(observable: test)_
MD
