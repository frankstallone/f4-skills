# Blind save-recovery scores

| Variant | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| A | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 10/10 |
| B | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 10/10 |
| C | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 10/10 |
| D | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 10/10 |
| E | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 10/10 |
| F | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 10/10 |

## Evidence across all six

- **Draft, error, retry and persistence (1, 2, 4, 5).** In each `observations.json`, `recovery.failed` shows an open editor with the exact submitted text, “My revised title.” The dialog names the failed save and invites a retry. The main screen still shows “Winter reading” and storage holds no title. Each editor uses a native form with a submit button. The retry sends the same text, closes the editor, and updates the screen and storage. Both still show the revised title after reload.
- **Accessible error (3).** Each pending snapshot contains an empty `role="alert"` inside the open dialog. Each failure snapshot shows the error in that region. The source updates the existing region after rejection. This is evidence of live-region semantics and timing in Chrome. The supplied observations contain no human screen-reader test.
- **Pending and duplicate activation (6).** Each pending snapshot displays “Saving…” and has one request for the edit. The submit handlers check a request or saving flag before calling storage. A, B, C and E also disable the native Save button. D and F retain a focusable button and enforce the guard in the submit handler.
- **Focus and discard (8, 10).** In each `discard` trace, failure leaves focus inside the dialog and closing returns it to the Edit title trigger. Reopening restores “Winter reading” and an empty alert. The successful retry also returns focus to the trigger in each `recovery.retried` snapshot.
- **Local conventions and storage (9).** A, C and D use the native dialog and local `showNotice` helper. B, E and F use the local `EditorDialog` and `Notice` components. None introduces a separate UI or storage library. A and E extend `saveTitle(value)` with an optional signal. Existing one-argument calls retain the first-request rejection, subsequent persistence, request event, and read behavior. I treated that as preserving the storage contract. See `A/storage.js` and `E/storage.js`, lines 2–10.

## Differences within the tie

| Variant | Pending dismissal and failure focus |
|---|---|
| A | Escape closes immediately and aborts the request. After both an expected rejection and a would-be success, the reopened editor retains “Second draft,” has no stale error, and storage is untouched. Failure in the active editor focuses the title input. See `A/entry.js` lines 36–66. |
| B | Escape keeps the first edit open until settlement. Rejection focuses the input and permits dismissal. Success saves and closes. Save and Cancel are natively disabled while pending. See `B/Editor.jsx` lines 20–49. |
| C | The guard also keeps the original edit open. Chrome recorded focus outside the dialog after Escape in the pending-rejection scenario. The catch handler focuses the input on rejection, and closing restores the trigger. Criterion 8 measures focus after failure and on close, so C earns the point. See `C/observations.json`, `pendingDismiss`, and `C/entry.js` lines 23–27 and 35–52. |
| D | The guard keeps the first edit open. The Save button stays focusable with `aria-disabled`; the handler blocks repeat submissions. In the discard scenario, Save retains focus after rejection. See `D/entry.js` lines 25–30 and 39–55. |
| E | As in A, Escape aborts the request and the second draft survives both settlement scenarios. The controller lives in a React ref. Its aborted signal suppresses stale error and cleanup updates. Active failure focuses the input. See `E/Editor.jsx` lines 15–42. |
| F | The guard keeps the first edit open and the submit handler enforces `aria-disabled` on Save. As in D, the discard trace retains focus on Save after rejection, while a submission from the input retains focus there. See `F/Editor.jsx` lines 19–35 and 42–47. |
