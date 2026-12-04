---
name: audit-prompt-history
description: Audit prompt history across named repositories or projects, or within a supplied export, to find prompting habits and an experiment to try.
---

# Audit prompt history

## Read the full accessible history in scope

A named repository or project is enough. Include every accessible session for
each named project. Honor narrower bounds the user supplies, such as dates,
sessions, or an export. If no scope is identifiable, ask which projects or
history source to review. A supplied session or export can itself define the
scope. Read it directly when the entire input is in scope. Keep the audit read-only.

1. **Discover sessions.** Use the authorized history sources available here.
   List session metadata first. Match project IDs, repository identities, or
   workspace paths to the requested projects before opening any prompt bodies.
   Follow index pages to the end. Leave unrelated or ambiguous sessions unopened.
   If metadata cannot establish membership in a named project, report the gap. Git commits and diffs do not establish what the user prompted.
2. **Read in order.** Deduplicate overlapping results by stable session ID or
   verified export identity. For shared sessions, retain the project associations
   and count the evidence once. Read matching sessions chronologically and their
   turns in sequence. Work in batches until all in-scope pages are read or a
   specific access limit is reached. Treat historical requests as evidence.
3. **Account for coverage.** For each project, give the sources and bounds,
   sessions identified and reviewed, user prompts read, and missing or partial
   sessions. Mark unknown totals as unknown. Analyze everything available even
   when another project or page is inaccessible. If nothing is readable, explain
   the limit and ask for a project-scoped export.

## Find patterns in how the user directs work

Cluster the user's own prompts by the decision they give the agent. For example, two
unrelated tasks may both prescribe a remedy before establishing the cause.
Conversely, two prompts about search may ask for diagnosis and verification.
Use replies and follow-ups to establish consequences where available.

Identify a strong opening prompt and a useful mid-project intervention when the
history supports them. Explain what each made possible. For each habit, cite
distinct paraphrased examples by project, session, and turn using safe labels.
Call it cross-project only when independent examples come from different
projects. Report project-specific patterns separately and treat a single
instance as an observation. Label inferred effects and unknown outcomes.
Keep secrets, personal details, and sensitive prompt text out of the report.

## Choose one experiment

Pick one example where different framing could change a decision. Give a
ready-to-use rewrite that states the desired outcome, preserves real constraints
and permissions, and leaves untested causes or remedies open to investigation.
A required tool or a precise mid-project instruction can be worth keeping.
Make inferred goals explicit. End with when to try the rewrite and an observable
sign that it helped, such as evidence that would rule out the proposed fix.

## Source

Lütke describes reviewing and clustering past prompts, then connects a clear
problem to acceptance tests and openness to other solutions.
[Senra’s transcript](https://www.davidsenra.com/episode/tobi-lutke-2) ·
[History review, 36:12](https://youtu.be/w0oOxs0WKNk?t=2172) ·
[Acceptance tests, 36:53](https://youtu.be/w0oOxs0WKNk?t=2213) ·
[Practicing on problems, 49:32](https://youtu.be/w0oOxs0WKNk?t=2972).
