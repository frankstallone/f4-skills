# Ticket notes transfer test

Can Codex apply the same design engineering candidate to an ongoing support workflow? An agent can leave a ticket, start a second draft, and receive the first response later. Unlike the original dialog test, the client and server have separate lifetimes. A commit can succeed even if the browser receives an error.

## Experiment

Four fresh implementation agents receive the same [ticket notes task](TASK.md) and identical starting app. Two receive no project skill and two receive the unchanged [forms candidate](../candidate/f4-design-engineering/SKILL.md). Each agent sees only its own app, task and tools. The working directories have neutral names. The prompt tells each agent to use project skills if present. It leaves the navigation, state, and recovery design decisions to the agent. All use the same read-only service boundary. A separate scorer receives anonymously labeled results and the [frozen rubric](RUBRIC.md).

The project uses plain browser APIs and a local Python HTTP service. This experiment checks transfer from a modal title edit to a multi-ticket composer. It tests the incremental benefit of the candidate over unaided Codex. It does not compare frameworks or the original private skill.

## Reproduce

Install the dependencies in the parent evaluation directory with `npm ci`. You also need Python 3 and Chrome. In this directory:

```sh
runs=$(mktemp -d)
sh prepare.sh "$runs/first"
sh prepare.sh "$runs/second" --skill
```

Prepare two more independent runs the same way. Start new Codex sessions with the same settings. Use this instruction for each, substituting only the directory:

> You are a Codex implementation agent. Own only DIRECTORY. You are not alone; preserve others' work. Read TASK.md and implement it in this app. Look for project guidance under .agents/skills and use it if present. Use no other skills, network services, or external source. Do not inspect other runs or delegate. Keep client.js and serve.py as the supplied service boundary. Node modules contain Playwright and Chrome is installed. You may add temporary verification scripts in your workspace. Report changes and checks briefly.

Use the browser observer to exercise eight scenarios. Each scenario starts a new HTTP service and browser context. The observer uses real POST requests. It can delay them independently, inject an unavailable response before commit, or forward a real write and drop only the reply. It captures the resulting server records, the visible UI and browser focus.

```sh
node observe.mjs "$runs/first" > "$runs/first-observations.json"
```

If a variant gives a control a different accessible name, inspect its rendered UI and retest the equivalent user action. An automation mismatch is inconclusive about behavior. Keep the rubric and scenarios fixed across variants.

Assign anonymous IDs in a shuffled order. Give a separate scorer the app source, observations and rubric without the condition key or implementers’ reports. Record the scores before revealing the key. Interpret them alongside differences between repeats of each condition.

To replay an implementation, prepare a fresh run, apply the corresponding results patch from the app root with `patch -p1`, then run the observer. The service supports interactive use with `python3 serve.py 8000` from the app root.
