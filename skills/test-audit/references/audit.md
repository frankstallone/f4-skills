# Audit workflow

Use this workflow for an existing suite after reading the test value check in
[SKILL.md](../SKILL.md). Keep the audit within the requested files or subsystem.

## Establish the baseline

Identify the production owners and test entry points, including relevant tests
outside the owner's directory. Check test configuration and CI selection so a
file's presence is not mistaken for execution.

Run focused baseline checks when feasible. Record the revision or working state,
commands, results, and any unrun scope. Separate product failures from fixture,
environment, and infrastructure failures; keep uncertain causes explicit.

When speed or reliability motivates the audit, repeat representative checks on
the same revision. Record test duration, CI wall time, and how often each
intermittent failure occurs (for example, 2 of 8 runs). Separate fixture setup,
test execution, teardown, and CI overhead where the measurements allow.

For a whole-subsystem audit, inventory its tests and group them by the behavior's
production owner. Account for each test declaration and distinguish table rows
when their value differs. For a narrow audit, record just the candidates and
the coverage needed to assess them.

## Gather evidence before edits

Read each candidate in full, its fixtures, the production path it exercises,
callers, and overlapping tests. Check history when the original reason is unclear;
inspect dependency documentation, types, or source when the finding depends on
dependency behavior. A source search finds candidates; it does not prove they
are redundant.

Review recent CI failures and available local failures in scope. Record which
tests caught confirmed regressions and what went wrong. Before consolidating or
removing one, show how the retained coverage catches that same defect or verify
that the requirement has retired. A clean or missing history cannot establish
redundancy.

Record a compact ledger in the report or working notes:

| Decision | Required evidence |
| --- | --- |
| Retain | Contract and a credible regression it detects. |
| Repair | Contract worth keeping and the assertion or fixture that fails to prove it. |
| Consolidate | Destination test and the assertions or cases it must absorb. |
| Remove | Why no current contract remains, or where equivalent proof already runs. |

Include candidate locations, distinct risks, and focused validation commands.
For a production seam proposed for removal, inspect its non-test consumers and
supported API role. Keep candidates with unresolved evidence and report the gap.

## Find the redundant layer

Compare the ledger across owners before deciding on edits. Tests that both reach
the same helper may still protect different wiring, error handling, persistence,
or ordering. Name the retained test for each contract and explain why it detects
the candidate's regression. A heavily mocked integration test may be weaker than
a focused test through a real adapter with fixed external I/O.

For each planned consolidation, specify what moves, where it moves, and which
support code becomes obsolete. Complete the plan when every proposed removal has
accounted for its contracts. Return it for an audit-only request; apply it when
fixes or pruning are authorized.

## Apply and verify an authorized batch

Work in small groups that share a production owner. Move unique assertions into
the retained tests before deleting their old home. Remove obsolete support paths
within scope and update test discovery or CI routing as needed.

Run the retained tests and relevant siblings. Compare the final diff with the
ledger: every removed contract needs running equivalent coverage or evidence
that the requirement has retired. For ambiguous replacement coverage, reproduce
the relevant defect or use a small deliberate mutation in an isolated copy to
confirm that the retained test fails for the intended reason. Restore the copy
afterward and report the limits of this check.

Investigate baseline failures rather than treating them as deletion candidates.
Repair product defects within the authorized scope; record unrelated defects as
follow-ups. Preserve failure evidence instead of weakening assertions or adding
retries to obtain a passing result.

For speed or reliability changes, repeat the baseline measurements under
comparable conditions. Compare test duration, CI wall time, and failure frequency.
If results fall short, identify the remaining bottleneck or the measurement
needed to locate it. Explain whether further work is justified.

Finish with decisions and their evidence, retained contracts, actual checks and
results, and remaining risks. Identify any in-scope files or cases not inspected.
