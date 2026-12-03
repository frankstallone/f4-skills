# Codex save-recovery evaluation

On December 1, 2026, a fresh Codex scoring sub-agent awarded all six implementations 10/10 on the rubric fixed before the runs. The candidate skill produced no measured gain over unaided Codex or the existing private skill on this task.

| Guidance | Plain JavaScript | React | Mean |
| --- | --- | --- | --- |
| No project skill | C · 10/10 | B · 10/10 | 10/10 |
| Original private skill | A · 10/10 | E · 10/10 | 10/10 |
| Portable candidate | D · 10/10 | F · 10/10 | 10/10 |

[Blind score matrix and reasoning](results/SCORES.md) · [Scoring rubric](RUBRIC.md) · [Reproduction instructions](README.md)

## What changed for the user

In both starting apps a failed save closed the dialog and lost the draft. All six implementations kept the draft, exposed an error and allowed keyboard retry. We reloaded the app after retry to check persistence. Each implementation used its project’s own dialog and feedback pattern.

The original-skill agent supported Cancel and Escape while the save was pending in both apps. It added an optional cancellation signal to the synthetic storage adapter. After reopening, a late response from the discarded edit never affected the new draft. This behavior is consistent with the original forms reference’s instruction to keep Cancel available during submission. The run cannot establish what caused the agent’s decision.

Both the unaided and candidate agents blocked dismissal until settlement. The rubric explicitly accepts either approach when the edit stays safe. The candidate kept Save focusable and guarded it against duplicate activation. The unaided plain JavaScript implementation briefly lost focus during a pending request. Focus returned after failure, which satisfied the rubric as written.

## What this establishes

The candidate’s short method was sufficient for these two apps. The task and rubric did not distinguish its benefit over the baseline. The dismissal difference identifies one design decision worth revisiting in the rewrite. Where the system supports abandoning a pending operation safely, the user can keep working during a slow response. Actual remote writes may still commit after client-side cancellation. An evaluation of that case needs a service that models both outcomes.

There was one implementation agent per condition, and each agent handled both stacks. Each had the same task and tools, and was instructed to consult locally supplied skills. This tests guidance under prompted discovery. The candidate covers forms and feedback only. Both apps run in the same browser, share a deterministic store, and model a single field. Browser focus and live-region evidence cannot establish what a screen-reader user hears. This sample does not establish a general improvement in Codex or across platforms.

A useful next trial would freeze a new rubric for a save that is slow enough for someone to leave, reopen and continue editing while the original request can still commit. Score both the newer draft and the persisted record. Keep this first trial and its scores intact.

## Run record

- Three fresh implementation sub-agents, two fixtures per agent, and one separate scorer. The scorer received shuffled A–F source and Chrome observations only, plus the frozen rubric.
- Node.js 26.13.1, Playwright 1.65.1, Chrome 158.0.8127.38, React 19.2.3 and Vite 7.3.0. The runs used Codex desktop sub-agents with inherited model settings.
- Private skill revision: `9063ea4b64f7b798734b59831bea35d0a9fae2f2`.
- SHA-256 of the frozen rubric: `8b936e8b5a69e29a2ab2a0f6278c339e42c874024bb8aa2bb2f45b7932e20bad`.
- Patches and observations are in [results](results/). Each patch was applied to a fresh fixture and checked against the files the evaluator scored. In the blind judge’s notes, paths such as `A/entry.js` refer to that reconstructed application, and `A/observations.json` corresponds to `results/A.json`.
