# Blind grading

Each cell is one binary item from the frozen rubric. The evidence comes from the corresponding browser observations and the app source in each numbered folder.

| Item | 13 | 25 | 74 | 86 | Observed outcome |
|---|---:|---:|---:|---:|---|
| 1 | 1 | 1 | 1 | 1 | B showed “B still typing” with its editor focused while A’s request was outstanding. |
| 2 | 1 | 1 | 1 | 1 | B kept the draft, focus and empty list when A succeeded. Returning to A showed one “A original”, matching storage. |
| 3 | 1 | 1 | 1 | 1 | B kept its draft. Any visible failure summary belonged to A. |
| 4 | 1 | 1 | 1 | 1 | A reopened with “A original” and visible failure feedback. One action posted that text. |
| 5 | 1 | 1 | 1 | 1 | Switching back restored “Draft one” on A and “Draft two” on B before either was submitted. |
| 6 | 1 | 1 | 1 | 1 | Recovery left one “Please call back” in storage and one in the list. In 13, 25 and 74 the user retried. In 86 a list refresh automatically confirmed the stored note. |
| 7 | 1 | 1 | 1 | 1 | After reload, both the A list and storage contained “Received” twice, with distinct submission IDs in the requests. |
| 8 | 1 | 1 | 1 | 1 | “Next note” remained in the focused editor after “Submitted note” succeeded. |
| 9 | 1 | 1 | 1 | 1 | Retry posted “Submitted note” while “Next note” remained in the editor. A second action posted “Next note”. The list and storage contained both. |
| 10 | 1 | 1 | 1 | 1 | B finished while A was still pending. After both settled, each list matched its own storage with one note each. |
| **Total** | **10** | **10** | **10** | **10** | |

## Differences outside the score

- While working on B, 13, 25 and 86 show the posting result beside ticket A in navigation. In 74, the user must return to A to see its status.
- For an unchanged failed draft, 13, 74 and 86 label the action “Retry post”. In 25, the action still says “Post note”, with separate feedback telling the user they can retry. The explicit feedback and successful recovery satisfy item 4.
- In 74 and 86 the post button is enabled for a new draft on the same ticket while the previous request is outstanding. In 13 and 25 it stays disabled until that request settles. All four let the user type the next draft.

All four scored 10 out of 10. The range is 10–10 regardless of pairing. No scored item distinguishes the implementations.
