# Choose and run a model checker

Choose the smallest faithful model for the properties, not the checker based on
the app's language. Preserve working project tooling unless a change offers a
concrete improvement.

| Path | Choose when |
| --- | --- |
| EveryState with TLA+ | Explicit shared state, interleavings, distributed protocols, or existing TLA+ checks benefit from a compact specification. |
| TLA-ts with TLA+ | Existing specifications can be checked with the TypeScript checker; useful for compatibility, cross-checking or a project already using it. |
| TLA-ts with TypeScript | A bounded state machine is clearer in the team's language, or the model can exercise supported pure transition functions shared with production. |

Both tools check a finite model. Neither automatically verifies an entire web
application. Browser APIs, external services, persistence, random IDs, asynchronous
effects, and unbounded types may need bounded abstractions. Preserve interleavings
and effects that determine the property, then verify real boundaries with tests.

## EveryState

[EveryState](https://www.npmjs.com/package/everystate) runs explicit TLA+ models.
EveryState 0.3.1 requires Node 20 or newer; example verified on Node 26:

```sh
npm exec --yes --package=everystate@0.3.1 -- everystate -json -config Workflow.cfg Workflow.tla
```

For that version, completed safety checks return exit 0 and JSON status `ok`;
invariant violations return exit 12, status `invariant`, and the violated
property's `name`. Validate the exact status and search completion; preserve
the trace. Check the selected version's contract for other property kinds.

## TLA-ts

[TLA-ts](https://github.com/aidenybai/tla-ts) is published as npm package `tla`
with executable `tla`. Verify registry provenance, version, and runtime
requirements before using it. Examples verified on Node 26 with tla 0.0.23:

```sh
npm exec --yes --package=tla@0.0.23 -- tla -workers 1 -config Workflow.cfg Workflow.tla
npm exec --yes --package=tla@0.0.23 -- tla -workers 1 Workflow.tla.ts
```

In a TypeScript model, use finite literal unions or bounded records/tuples for
action inputs, state initialized at module scope, exported actions that return
nothing, and named exported boolean invariants. Check the generated TLA+
actions, input domains, property names and configuration; `compile` from the
pinned package exposes the generated model/config and supporting modules.
Inspect the [maintainer guidance](https://github.com/aidenybai/tla-ts/blob/main/skills/tla/SKILL.md)
for the version's supported constructs and restrictions.

For 0.0.23, exit 0 with completed search and no error is the expected passing
safety result; exit 12 with the exact reported invariant violation is the
expected failing result. Do not use exit code alone. Reject skipped exports or
actions relevant to the property, unsupported execution, incomplete searches,
or setup failures. A generated TypeScript configuration may disable deadlock
checking; inspect it. If deadlock or liveness is required and cannot be checked
faithfully, use a suitable explicit TLA+ specification/checker or report the gap.

A direct attempt on actual browser code may fail (for example, host crypto or
unbounded string IDs). Use an explicit finite model of the behavior, optionally
reusing pure logic where supported; never claim the browser code itself passed.

## Check a migration or a checker discrepancy

Start with the same TLA+ model and finite configuration in both tools so only
the checker varies. Require the known defect to fail with its named property,
the fixed design to finish, and a witness for the decisive transitions. For a
TypeScript rewrite, repeat those controls and inspect the generated actions.
Compare traces, supported properties, bounds, coverage and maintenance effort.
Do not rely on state counts alone or a benchmark against a different checker.
Keep the original and real regression checks until the replacement demonstrates
equivalent behavior. Do not ship duplicate model suites by default.
