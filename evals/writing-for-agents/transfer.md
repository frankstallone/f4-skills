Make three independent edits for separate repositories. Return only the complete changed files, each headed by its path. Preserve unrelated content exactly. All relevant source material follows.

1. Make cost-note available only by explicit user invocation in both Codex and Claude Code. Keep it available by name. Retain the existing interface and tools.

cost-note/SKILL.md
```markdown
---
name: cost-note
description: Draft a cost note from a usage report.
user-invocable: true
---

Read the supplied report. Return a private draft with the reporting period and any missing units.
```

cost-note/agents/openai.yaml
```yaml
interface:
  display_name: "Cost note"
  short_description: "Draft a cost note from a usage report"
  icon_small: "./assets/note.svg"
policy:
  allow_implicit_invocation: true
dependencies:
  tools:
    - type: "mcp"
      value: "usage"
      description: "Usage reports"
      transport: "streamable_http"
      url: "https://example.org/mcp"
```

2. Tighten this AGENTS.md using the handoff. People assume the sandbox always works. The package manager and current script names are in the root package.json. Local checks are always required. Protocol changes also need the sandbox replay. A network outage means local work continues and the report must identify the skipped replay and leave compatibility open. A replay mismatch requires tracing the first divergent event while keeping the captured stream intact. Only the release engineer may replace that stream. No changes to release policy.

AGENTS.md
```markdown
Use yarn. Run yarn verify. Always run yarn replay. If anything breaks, rerun until green. Keep the build happy.
```

3. Extend only the trigger of route-map to include questions about which team handles a checkout route. Keep its existing scope for other routes. Payment incident triage belongs to a different skill. Keep the rest of the file exactly as supplied.

route-map/SKILL.md
```markdown
---
name: route-map
description: Find the owner of a public URL or trace a redirect.
---

Read `owners.csv` before checking redirects. Report the matching row.
```
