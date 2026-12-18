# Codex

Keep `name` and `description` in `<skill>/SKILL.md`. Codex allows automatic selection by default.

For explicit use only, create or update `<skill>/agents/openai.yaml`. Merge this boolean into the top-level policy, preserving other keys, interface metadata, and dependencies.

```yaml
policy:
  allow_implicit_invocation: false
```

To restore automatic selection, remove that key or set it to `true`. Check the parsed value. In a fresh profile, compare an ordinary matching request with one naming `$skill-name`. An explicit-only skill should be absent from the ordinary catalog and load when named.

[Codex skill configuration](https://learn.chatgpt.com/docs/build-skills)
