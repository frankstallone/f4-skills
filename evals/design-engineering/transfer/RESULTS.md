# No observed benefit on ticket-note recovery

Two unaided Codex runs scored 10/10 and 10/10. Two runs with the unchanged design engineering candidate scored 10/10 and 10/10. A separate Codex agent scored the anonymized implementations against the ten criteria frozen before the implementation sessions. The observed difference in means was 0 points.

| Condition | Anonymous runs | Scores | Range |
| --- | --- | --- | --- |
| No project skill | 74, 86 | 10, 10 | 10–10 |
| Same forms candidate as the first evaluation | 13, 25 | 10, 10 | 10–10 |

The starting fixture lost a newer draft and duplicated a note when a real server commit succeeded but the acknowledgment was dropped. All four repairs handled those failures. Both candidate runs required pressing retry in the lost-receipt scenario. Unaided run 74 also required retry. Unaided run 86 queried the service and confirmed the saved note automatically. The rubric accepted both recovery paths. One run does not establish a reliable advantage for the unaided condition.

For the public skill decision, neither this task nor the original dialog tasks provide evidence that the candidate adds value for Codex. The fixture remains useful for detecting software regressions. There is no reason to add rules to the skill merely to change these scores. A future evaluation of design judgment should start from an observed unaided miss on real product UI, establish what the user experiences, and reserve a different screen to test transfer.

Four agents each repaired one fresh synthetic app. They had the same task, service documentation, dependencies and verification options. The candidate was explicitly discoverable in its two runs. This evaluates one area of the proposed skill on Codex with two samples per condition. It does not assess its other design guidance. No production repository or installed skill was changed.

[Independent scorecard](results/SCORES.md) · [Frozen rubric](RUBRIC.md) · [Setup and replay](README.md) · [Seed browser observations](results/seed.json)

The original rubric SHA-256 was `ed78387b23e897936ca15f263888bdac3c31732c01d364087a12aeb2eb0b1197`. The candidate file digests matched those recorded before the first evaluation: `ba8caf9d306aed51cb367f486df431ebe993d23528cfeff826cd20be891b66c4` for SKILL.md and `bf849136dd4ff1f05e9f27bf84df0d7c333a5bd8a0311067f87f363cd3adbabb` for its forms reference. All four patches replayed against the original fixture and reproduced the application files. The observer exercised all eight scenarios on all four repairs without a probe interruption.
