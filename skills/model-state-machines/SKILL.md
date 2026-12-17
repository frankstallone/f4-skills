---
name: model-state-machines
description: Audit implicit state machines with TLA+ and EveryState, or set up repeatable local model checks for a repository.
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

## Write the model

Deliver a runnable TLA+ module and matching finite EveryState configuration for
each machine. Model machines together when a shared event or resource determines
the property. Map each state predicate and action back to the cited evidence.
Define `Init`, named actions, `Next`, and a stuttering specification over the
variable tuple. Assign or preserve every variable in each action. Match atomic
steps to implementation boundaries. If code awaits between a guard and a write,
allow other enabled events to interleave. Represent an external effect in state
when a property depends on its occurrence, order, or multiplicity.

State the safety invariants and progress properties in plain language and TLA+.
Explain which follow from a contract and which test a hypothesis. Name each
property in the configuration. Justify every fairness or delivery assumption
needed for progress.
For example, a pending job can stay pending forever if its completion event
never arrives. Check that property antecedents and the transitions they concern
are reachable under the chosen bounds. List the bounds and omitted behavior.

## Check and report

Run EveryState with the repository’s existing launcher where practical. Pin the
checker version and request JSON output. For example, from the model directory
with npm and Node 20 or newer, run

```sh
npm exec --yes --package=everystate@0.3.1 -- everystate -json -config Workflow.cfg Workflow.tla
```

Keep deadlock detection active. If the whole model can terminate normally,
enable an explicit stuttering action only at those terminal states. Record the
command, version, configuration, properties, exit code, and reported status.
If EveryState is unavailable, encounters an unsupported construct, or stops
early, deliver the model and replay command and mark affected checks unverified.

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
