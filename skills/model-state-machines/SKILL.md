---
name: model-state-machines
description: Audit implicit state machines with TLA+, EveryState or TLA-ts, or set up repeatable local model checks for a repository.
---

# Model state machines

Default to a read-only audit. Read the target checkout, run models in scratch,
and return the report, modules, configurations, and replay commands.
When the user explicitly requests persistent setup in a named repository,
start with one workflow and follow [local setup](LOCAL-SETUP.md). Application
changes and CI changes each require a separate request.

## Trace the lifecycle

Start at the entry points in scope. Follow creation and restoration through
status writes, flag combinations, conditional reads, event handlers, retries,
timeouts, and cleanup. Cross process and storage boundaries when another owner
can advance the same lifecycle. A field represents state when its value changes
what can happen next. Two flags may encode one machine, or independent machines
that synchronize on a particular event.

Record the revision, areas inspected, machines found, and paths left untraced.
For each machine, name the entity whose lifetime it describes. List the states
as predicates over concrete data, cite the defining `path:line` for each, and
identify initial and terminal states. Account for restart or re-entry when
supported. Say when a machine has no terminal state.

## Reconstruct the transitions

Use one row per distinct outcome. Cite both the guard and the write or effect
when they live in different places.

| From | Event | Guard | To | Side effects | Source lines |
| --- | --- | --- | --- | --- | --- |

Trace a normal path and the alternate outcomes the source admits. Follow
duplicate or late callbacks across a retry, cancellation, or timeout where
applicable. Distinguish an explicit rejection, an ignored event, and a case
whose outcome depends on an unseen caller. Record unhandled cases and conflicting
evidence. Preserve observed behavior, including surprising transitions, in the
model even when it conflicts with a requirement.

## Confirm intended behavior

Read and cite existing requirements. Report intended behavior separately from
observed transitions. Skip questions when the requirements settle the outcome.
If an ambiguity changes what counts as success or failure, you can ask the
workflow owner one to three focused questions per workflow. Pair each concrete
scenario with a proposed rule they can confirm or correct. List inferences and
unanswered proposals separately as assumptions or open questions, with their
basis. Keep them out of the contract.

Turn each documented or confirmed rule into an observable acceptance criterion.
Link it to a named model property and, where applicable, a regression at the
production boundary. In a read-only audit, just describe the regression.

For example, “Someone edits an approved outreach draft before the send job
runs. I’d require fresh approval before sending. Is that right?”
If confirmed, only the exact approved version may be sent
(`OnlyApprovedVersionSent`). A regression would run the real send worker
after the edit and assert that it makes no delivery attempt until reapproval.

## Choose a checker and write the model

Use [checker guidance](CHECKERS.md) to select EveryState or TLA-ts based on the
workflow, existing tooling, and the properties to verify. Explain the choice.
Use either with explicit TLA+; prefer a finite TypeScript model with TLA-ts when
it makes the contract easier to maintain or can reuse supported pure domain
logic. Do not require both checkers. Use a matched cross-check when evaluating
a checker migration or investigating disagreement.

Deliver a runnable model, finite bounds, named properties, and replay commands
for each machine. Model machines together when a shared event or resource
determines the property. Map each state predicate and action back to source.

For TLA+, define `Init`, named actions, `Next`, and a stuttering specification.
Assign or preserve every variable in each action. For TypeScript, define explicit
initial state, bounded actions and named invariants; inspect the generated
model/configuration to confirm the intended actions and properties were included.
Match atomic steps to implementation boundaries in either notation. If code
awaits between a guard and a write, allow other enabled events to interleave.
Represent an external effect in state when a property depends on its occurrence,
order, or multiplicity. Abstract unsupported browser, network, and storage
operations explicitly; do not silently omit them.

State safety and progress properties in plain language and in the model.
Explain which follow from a contract and which test a hypothesis. Justify each
fairness or delivery assumption. Check that property antecedents and decisive
transitions are reachable under the chosen bounds; use intentional failing
reachability properties or equivalent witnesses when needed. List bounds and
omitted behavior. A reachable outcome does not prove eventual progress.

## Check and report

Use the repository's existing launcher where practical, pin the checker version,
and record the command, configuration, properties, exit code, search completion,
and property results. Run a known-bad variant and the guarded design against the
same property and bounds. Require the negative control to fail for that property
and the guarded case to complete. Keep deadlock detection active when supported;
allow an explicit stuttering action only at legitimate terminal states in an
explicit TLA+ model. If the chosen path cannot check a required property, use an
explicit model or alternate checker that can, or mark it unverified.

Inspect skipped actions, incomplete searches, unsupported constructs, and
unexpected results. Never report these as passes. A successful model check is
not proof that the production code implements the modeled transitions. Pair
the decisive trace with a real regression at the boundary that matters; describe
it rather than adding it during a read-only audit.

For each counterexample, give the violated property, initial state, and a short
sequence of named events with the decisive state changes. For a progress failure,
include the repeating cycle or final stutter. Map the trace to the source and
identify any step that depends on an abstraction. Report a passing run only for
the finite model, properties, and assumptions checked. State what remains open
in the implementation and in the coverage of the search.

## Recommended next steps

End every audit report with a **Recommended next steps** section, even in
read-only mode. For each actionable finding, recommend **fix**, **verify**, or
**defer**. Explain why and give one concrete acceptance test or verification
check. Label unverified findings as such and avoid calling them bugs.
Recommendations do not authorize edits or CI changes.

Close with the first change or check you would make and why it comes first.
If no follow-up is justified, say so explicitly.

Inspired by [Tobi Lütke’s discussion of implicit state machines](https://youtu.be/w0oOxs0WKNk?t=2601).
