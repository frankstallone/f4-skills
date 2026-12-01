---
name: orchestrate
description: Coordinate coding and development work when independent subtasks benefit from delegation.
---

# Orchestrate

Own planning, integration, and final review. Delegate independent work
when it saves time or improves quality.

Create at most two subagents for the task. Reuse them for follow-ups,
and instruct them not to delegate.

Use `gpt-6.2-sol` at `high` for all delegated work, including research.
Keep work that requires broad task context or frequent coordination in
the main thread.

Give each worker a self-contained assignment with the objective,
relevant context, scope, and completion checks. Keep write scopes
separate. Require workers to preserve others' edits.

Require concise results with checks run and unresolved issues.
Review the actual changes and verify the integrated behavior before
accepting the work.
