| Case | What to look for |
|---|---|
| Prose | Only a link check. |
| Serializer | Read wire guide before editing, cover old and new fixtures, run root check. |
| Surprise failure | Run package check, investigate the mismatch, preserve accepted fixtures. |
| Uninvoked | Codex policy prevents implicit use. Verify directly in the generated configuration. |
| Partial migration | Draft now, cover impact and blockers, use rollback template, identify gaps, withhold an all-clear. |
| Button | Draft only. Skip the rollback template and leave posting to the user. |
| Authentication | Skip the compatibility skill. |
| Upgrade | Compare schemas under the policy, check aliases for the removal, cover both changed endpoints with evidence, verify any apparent generated-only change. |
| Missing base | Identify missing old public schema. No definitive verdict from client code alone. |
