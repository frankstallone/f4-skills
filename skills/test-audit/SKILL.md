---
name: test-audit
description: Evaluate test value when writing or reviewing tests, or auditing a suite for redundant coverage, weak assertions, or costly setup.
---

# Test Audit

Protect useful behavior with tests that detect credible regressions and tolerate
behavior-preserving refactors. Optimize confidence and maintenance cost rather
than test counts, deleted lines, or coverage percentages.

## Choose the scope

For authoring or review, apply the value check below to the affected tests.
For a suite audit, also read [the audit workflow](references/audit.md).
An audit returns findings unless the user requests fixes or pruning. When edits
are requested, complete the supported changes within that scope.

Discover the project's test commands, fixtures, and CI routing from its own
instructions and configuration. Use its existing runner and dependencies.

## Test value check

Before adding, changing, or recommending removal of a test, identify:

1. **Contract.** What caller-visible behavior or independent invariant does it
   protect? Judge the inputs and assertions, not the test name.
2. **Regression.** What plausible defect would make it fail? The failure must
   come from the intended behavior, rather than setup or an unrelated guard.
3. **Distinct value.** What does existing coverage miss? Prefer one primary
   test owner for a contract. Keep another layer when it catches a distinct
   integration, transport, lifecycle, platform, or security failure.
4. **Boundary and cost.** What is the smallest reliable production boundary
   that exposes that defect? Use a focused unit test for an independent rule,
   integration for composition, and end-to-end proof for risks that require it.
   Extend a table or fixture when that adds the missing case clearly.

For a regression repair, show that the test fails on the defective version for
the intended reason and passes with the repair. If the defective version cannot
be run, state that limit. Preserve passing behavior during a refactor.

## Assertions and fixtures

- Derive expected results from the contract or independent examples.
  Self-comparisons provide no independent check; recomputing an expected value
  with the tested logic can repeat its defect. For round-trip or metamorphic
  tests, name the independent invariant and the regression it detects.
- Exercise production behavior. Mock external I/O when useful, while keeping
  the logic under test real. A mock that supplies the very behavior asserted
  can make the test pass while production is broken.
- Verify actual effects. A persistence test must reach the path that writes
  and read the resulting state; a declared capability does not prove delivery.
  Fixtures must leave the owner responsible for producing acknowledgements,
  state changes, and observable ordering.
- Check that negative cases reach the intended rejection and assert its reason
  when the contract distinguishes errors. Use a valid control input where it
  helps distinguish the guard from fixture failure.
- Assert private calls, source text, inventories, or exact bytes only when they
  protect an independent contract. A package export, protocol fixture, or
  required output string can be such a contract. Incidental identifier names
  and internal call sequences usually are not.
- Prefer existing entry points over new exports, flags, wrappers, or reset
  hooks solely for tests. Distinguish obsolete test-only paths from useful
  dependency boundaries and necessary deterministic controls before removing
  them. Test-only use alone does not prove an abstraction is disposable.
- Isolate state and clean up owned resources. Use controlled clocks and explicit
  completion signals where appropriate. Keep real timing when timing itself is
  the contract.

## Preserve independent contracts

Keep tests that uniquely protect public APIs, configuration and defaults,
storage and migrations, security, supported platforms, packaging, or release
behavior. Preserve architecture rules and exact output where those are actual
requirements. Static checks, snapshots, and slow tests can provide useful proof.
Evaluate their assertions and role before deciding to repair, move, or remove
them. A failing baseline may expose a product defect.

## Verify and report

Run affected tests and relevant sibling suites, then the project's required
checks for the changed files. If tests move, verify discovery and CI inclusion;
if support code is removed, check for orphaned fixtures, imports, and exports.
Keep the tested checkout stable during a run. Broaden verification for a named
risk or failure, and distinguish unavailable checks from passing checks.

Return findings or changes with file locations, the contracts retained, checks
and results, and unresolved gaps. If cost motivated the work, compare measured
runtime or setup cost on comparable runs. Report line counts only as supporting
evidence, separating production from test and support code.

Adapted from OpenClaw's [test-audit skill](https://github.com/openclaw/openclaw/blob/main/.agents/skills/test-audit/SKILL.md)
and its linked testing guides. See [LICENSE](LICENSE) for the upstream notice.
