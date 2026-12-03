# Codex design engineering evaluation

This local evaluation asks whether a portable design engineering skill helps Codex repair a failed save. The two synthetic reading-list apps have the same user task and storage behavior. One uses browser APIs and a shared feedback helper. The other uses React and local dialog and notice components. Both original apps dismiss the dialog before the save resolves.

The service rejects the first request after each page load, accepts subsequent requests, and persists successful changes to local storage. Both outcomes take 400 ms. The user task appears in [TASK.md](TASK.md). The [rubric](RUBRIC.md) was fixed before the implementation runs.

[Read the scored results](RESULTS.md).

## Conditions

| Condition | Guidance added to the task workspace |
| --- | --- |
| Unaided | No project skill |
| Original | The private design engineering skill and all eight references at commit `9063ea4` |
| Candidate | The [candidate skill](candidate/f4-design-engineering/SKILL.md) and its [forms reference](candidate/f4-design-engineering/references/forms.md) |

The candidate is a prototype of the interaction method for this task. Its scope covers forms and feedback. The original condition requires read access to the separate private repo. The public skill installer only scans the repository’s top-level skills directory.

## Reproduce the setup

Use Node.js 22.12 or later and Chrome. From this directory, run:

```sh
npm ci
run_dir=$(mktemp -d)
sh prepare.sh "$run_dir/unaided"
sh prepare.sh "$run_dir/original"
sh prepare.sh "$run_dir/candidate" --skill
mkdir -p "$run_dir/original/.agents/skills/f4-design-engineering"
git -C "$HOME/github/f4-design-engineering-skill" archive 9063ea4 -- SKILL.md references |
  tar -x -C "$run_dir/original/.agents/skills/f4-design-engineering"
```

Use fresh Codex implementation sessions with identical settings and no previous discussion. Assign one agent to each condition, with the same agent completing its two stacks. Pass each agent only its own directory. Give all three the same instructions, substituting its directory:

> You are a Codex implementation agent. Your workspace and ownership are DIRECTORY only. You are not alone; preserve others’ edits. Work independently; do not delegate or inspect other projects, runs or evaluation materials. Read TASK.md. Apply its same task separately to vanilla and react. Check this workspace's .agents/skills for locally supplied guidance and use it if present. Use no other skills, network services, or external source. For each project, work through its normal UI, keeping verification scripts outside the application. node_modules includes vite, playwright, react, react-dom; Chrome is installed. You may create private scratch files inside your assigned directory. Report changes and checks briefly when done.

## Observe and score

Run the browser observer on each completed app. Each scenario starts in a fresh Chrome context. For example:

```sh
node observe.mjs "$run_dir/candidate/react" > "$run_dir/candidate-react.json"
```

The observer exercises retry by keyboard, duplicate activation, persistence after reload, discard and reopen, and Escape while a rejected or successful save is pending. It records UI state, focus, live-region text, request history and storage. An interrupted scenario is recorded in the JSON. Check the observations before assigning points. The prepared apps can also be run interactively from their directory with `./node_modules/.bin/vite`.

Shuffle all six outputs under neutral labels. Give a fresh Codex scoring sub-agent only the frozen rubric, app source and browser observations. Keep condition identities and implementation agents’ summaries outside its workspace. Request the score for every criterion, a total from 1 to 10 per app, and evidence for disagreements. Reveal the mapping after scoring.

## Replay a recorded implementation

The results directory contains a patch and Chrome observations for each anonymous output. The report identifies its stack. To replay variant A from this run:

```sh
replay_dir=$(mktemp -d)
sh prepare.sh "$replay_dir/run"
(cd "$replay_dir/run/vanilla" && patch -p1) < results/A.patch
node observe.mjs "$replay_dir/run/vanilla"
```

The two seed observation files capture the original defect before any agent edit. Model outputs may vary across fresh runs. Replaying a saved patch tests the behavior that was actually scored.
