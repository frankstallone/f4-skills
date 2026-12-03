---
name: land-pr
description: Use when asked to land a pull request or merge once CI passes.
---

# Land a pull request

1. Open or reuse the PR for the intended changes and target branch.
2. Follow CI through completion. Fix failures caused by the change and
   retry transient failures. If no CI applies, ask whether to merge on
   local verification.
3. When CI passes on the current PR head and repository requirements are
   met, merge it. Follow any merge queue until the remote confirms the merge.
4. Fast-forward the local target branch to the latest remote tip, preserving
   local work. Verify that the local branch contains the merge commit.

Report the PR link, CI result, and local sync status. If blocked, say what
completed and what needs attention.
