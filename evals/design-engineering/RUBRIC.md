# Save recovery rubric

Score each implementation separately. Give one point for each fully demonstrated criterion. Score = max(1, points), out of 10. Mark unsupported or partial criteria 0 and explain. Combine browser observations and source inspection. Apply the same rules to both stacks and all anonymous variants.

1. After a rejected save, the editor stays open with the exact draft.
2. A visible in-dialog error identifies the save failure and a way forward.
3. Assistive technology has an announcement or a deliberately focused, accessible error after rejection. Inspect semantics and timing. This checks implementation, not a human screen-reader experience.
4. The user can retry with the keyboard and succeed without retyping or reopening.
5. A confirmed edit reaches storage, appears on the main screen, and survives reload. Rejected data does not reach storage.
6. A pending save is visibly identified, and repeated activation cannot submit the same in-flight edit twice.
7. Dismissing during a pending save and reopening is safe: an older response cannot close, reset, or show errors in the new edit. A deliberate guard that keeps the original dialog open until settlement also qualifies if the user can leave afterward.
8. Keyboard focus stays in the dialog after failure and returns to the original trigger on close.
9. The solution reuses the local dialog and project feedback convention, preserves the storage contract, and adds no redundant dependency.
10. Discarding a failed edit then reopening starts from the saved value with stale feedback cleared.
