# Claude Code

For explicit use only, set `disable-model-invocation: true` in the YAML frontmatter of `<skill>/SKILL.md`. Preserve the other fields and keep user invocation enabled. To restore automatic selection, remove that field or set it to `false`.

Check the parsed frontmatter. In a fresh session, compare a matching request with one starting with `/skill-name`. Only the slash command should load an explicit-only skill.

[Claude Code invocation controls](https://code.claude.com/docs/en/skills#control-who-invokes-a-skill)
