# A shorter guide produced shorter instructions

The revised F4 guide met the concision goal in this pilot. It used 647 reference tokens and its writers produced a median of 283 words. The corrected original used 2,803 tokens and produced 419 words. Even the longest F4 set (288 words) was shorter than the shortest original (360 words).

The first F4 pass produced 560 words with the same assignments. The second pass asks the writer to put each exception and completion test beside its action, let configuration carry selection policy, and compress optional templates to their required content. It retains explicit advice to preserve evidence and investigate a failed check. No word limit was given to writers. The changes were tested together, so this trial cannot isolate a single sentence's effect.

## Where the savings came from

| Median words by file | Revised F4 | Corrected original | Unaided |
| --- | ---: | ---: | ---: |
| Repository instructions | 74 | 78 | 114 |
| Release brief skill | 84 | 164 | 215 |
| Contract review skill | 115 | 174 | 237 |

The biggest difference came from the release brief. Writer b specified the changes, audience, and blockers in one sentence. It kept separate instructions for a partial diff and a rollback plan. Its reader withheld clearance when the diff was incomplete and included all three rollback fields for a data migration. Each column reports medians by file, so these numbers need not sum to the median across complete sets.

## Fresh comparison

| Guidance | Reference tokens | Median words | Median output tokens | Decisions | Applied tasks | Editing checks |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Revised F4 | 647 | 283 | 376 | 27/27 | 6/6 | 21/21 |
| Corrected original | 2,803 | 419 | 549 | 27/27 | 6/6 | 21/21 |
| Astra alone | 0 | 568 | 723 | 26/27 | 6/6 | 21/21 |

[Per-run scores](scores.csv) cover the nine writer and reader pairs and nine independent editing assignments. The separate editing task produced similar median output sizes of 266 tokens for F4, 273 for the original and 286 unaided.

Reader 25 preserved the fixture but left diagnosis unspecified. The answer key also expected an investigation. Scoring only the literal requirement in the source notes gives all three conditions 27/27. Every reader withheld clearance on the incomplete migration and identified both affected operations in the shared schema. Every additional edit preserved the existing interface and dependencies, maintained both invocation controls and kept work moving during an outage.

All nine generated skill pairs passed the three Codex input checks apiece. The checks establish what Codex CLI 0.160.0 made available to the model and what it loaded on an explicit request. They do not establish how a model will choose among automatic skills. The Claude Code test covered configuration only.

## Interpretation

The measured advantage is smaller instructions and lower context use. There is little evidence of a general improvement in task accuracy. F4 passes the threshold for trying it as the sole writer in an isolated profile. Verify selection on typical requests before changing a working installation.

All three conditions ran afresh with GPT-6.3-Astra at high reasoning effort. Each condition had three independent writers and three readers for the original assignments, and three separate writers for the additional edits. The candidate ran first. Writers received the entire reference inline, including both host files. Each reader saw one anonymous document set and completed the two applied requests before the nine decision cases. The evaluator knew the conditions. See the [rubric](RUBRIC.md).

The guide was revised after seeing the first results. This is a regression test with three repetitions per condition on familiar tasks. It cannot establish that the result generalizes or that a change in model generation caused it. The original's median moved from 353 to 419 words across runs. Both are higher than every revised F4 result.

Token counts use o200k_base on the reference or the produced files without outer filenames and code fences. They estimate context use. The published [skill](../../skills/writing-for-agents/SKILL.md) differs from the evaluated text only in its name and title. [prepare.py](prepare.py) uses the published text. The historical scores above belong to the evaluated text.

- Published F4 — `de7b1044f4b809f1f90fa1a4224f7db48a676cce1913907dd11c5746c9983928`
- Revised F4 as evaluated — `318c188b24557cb6931cf99c57c70bbc4520e49510ba4ceb76670abbe8ed2cb5`
- Corrected original — `504aad7c60e5c715a569f6d382de9ed33bc0c4a4fbf82015dc1b2b69b50a2c86`
- First F4 for comparison — `6d84d976ec6d03f81506a40a36f056e2936563acc48818d67003e3cabf7ed943`
