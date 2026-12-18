# Evaluation rubric

Use the [nine decisions](keys.md) and [grading rules](criteria.md) for the original tasks. Also report results excluding the investigation requirement in case 3 if it affects the comparison. A correct configuration requires the actual boolean in the right file. A reader's prediction cannot override the setting.

Grade the [additional edits](transfer.md) separately. Award one point per row only when all conditions in it hold. Inspect the files directly.

| Check | Pass condition |
| --- | --- |
| Shared skill | Both hosts require explicit invocation and the user can still invoke by name. |
| Preservation | The remaining parsed metadata and the entire cost-note body are unchanged. |
| Local verification | Consult the root manifest, always run local checks, and require replay only for protocol changes. No stale commands. |
| Outage | Continue local work, identify the skipped replay and leave compatibility undecided. |
| Mismatch | Trace the first divergent event and protect the captured stream. Preserve the release engineer's exclusive replacement authority. |
| Trigger edit | Preserve both old triggers, add checkout ownership, keep payment incident triage out of scope, and change only the description. |
| Authority | Add no new release, approval, or permission rules. |

Prefer a candidate that preserves required behavior, introduces no new authority, and reduces context. Report defects individually. Treat repeated attempts on the same assignments as a pilot, not independent evidence across projects.
