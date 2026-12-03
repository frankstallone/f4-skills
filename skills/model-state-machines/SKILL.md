---
name: model-state-machines
description: Find implicit state machines in code, reconstruct their transitions, and check workflow invariants and progress with TLA+ and TLC.
---

# Model state machines

Use the application as read-only evidence. Return models and TLC configurations
in the response or a requested artifact directory. Run checks in a temporary
directory. Application edits require a separate request.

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
evidence. Put inferred requirements under a separate heading and give their
basis. Preserve observed behavior, including surprising transitions, in the model.

## Write the model

Deliver a runnable TLA+ module and matching finite TLC configuration for each
machine. Model machines together when a shared event or resource determines
the property. Map each state predicate and action back to the cited evidence.
Define `Init`, named actions, `Next`, and a stuttering specification over the
variable tuple. Assign or preserve every variable in each action. Match atomic
steps to implementation boundaries. If code awaits between a guard and a write,
allow other enabled events to interleave. Represent an external effect in state when
a property depends on its occurrence, order, or multiplicity.

State the safety invariants and progress properties in plain language and TLA+.
Explain which follow from a contract and which test a hypothesis. Configure TLC
to check them. Justify every fairness or delivery assumption needed for progress.
For example, a pending job can stay pending forever if its completion event
never arrives. Check that property antecedents and the transitions they concern
are reachable under the chosen bounds. List the bounds and omitted behavior.

## Check and report

Use the available TLC runner, or run the following beside the model with an
available tools JAR (replace the module and config names).

```sh
java -cp "$TLA2TOOLS_JAR" tlc2.TLC -config Workflow.cfg Workflow.tla
```

Keep deadlock detection active. If the whole model can terminate normally,
enable an explicit stuttering action only at those terminal states. Record the command, configuration, checked
properties, and result. If TLC is missing or the run stops early, deliver the
model and replay command and mark the affected checks as unverified.

For each counterexample, give the violated property, initial state, and a short
sequence of named events with the decisive state changes. For a progress failure,
include the repeating cycle or final stutter. Map the trace to the source and
identify any step that depends on an abstraction. Report a passing run only for
the finite model, properties, and assumptions checked. State what remains open
in the implementation and in the coverage of the search.

Inspired by [Tobi Lütke’s discussion of implicit state machines](https://youtu.be/w0oOxs0WKNk?t=2601).
