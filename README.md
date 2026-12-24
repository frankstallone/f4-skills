# f4-skills

Agent skills for software development, design, and writing.

| Skill | Use it to |
| --- | --- |
| [audit-prompt-history](skills/audit-prompt-history/SKILL.md) | Review prompt history across projects, find recurring habits, and try a better way to frame the next task. |
| [choose-web-3d-renderer](skills/choose-web-3d-renderer/SKILL.md) | Choose a renderer for an interactive browser scene or assess a proposed migration. |
| [design-engineering](skills/design-engineering/SKILL.md) | Build and review product interfaces using the project’s components and the tasks people perform. |
| [design-logo-mark](skills/design-logo-mark/SKILL.md) | Design or refine a brand symbol, wordmark, or pair using [visual references](skills/design-logo-mark/references/visual-language.md) and check the result at its intended size. |
| [land-pr](skills/land-pr/SKILL.md) | Open a pull request, merge when CI passes, and update the local target branch. |
| [model-state-machines](skills/model-state-machines/SKILL.md) | Trace implicit state machines to source lines or set up repeatable local checks with TLA+, EveryState or TLA-ts. |
| [orwell-writing](skills/orwell-writing/SKILL.md) | Apply Orwell’s rules to draft clearer prose or edit a passage while preserving the author’s voice. |
| [preview-social-image](skills/preview-social-image/SKILL.md) | Create or review social card artwork, [compare link previews](skills/preview-social-image/LINK-PREVIEWS.md) in light and dark themes, or check a profile banner’s crop. |
| [prune-ui](skills/prune-ui/SKILL.md) | Find and remove clutter from an app screen while keeping actions available as roles and data change. |
| [test-audit](skills/test-audit/SKILL.md) | Assess which regressions a test detects and whether to retain, repair, combine, or remove it. |
| [typography-scale](skills/typography-scale/SKILL.md) | Choose a starting type scale and check it against real copy at the narrowest supported width. |
| [writing-for-agents](skills/writing-for-agents/SKILL.md) | Write, shorten, or review skills, AGENTS.md, CLAUDE.md, and product guidance that agents use to make decisions. |

## Install

```sh
npx skills add frankstallone/f4-skills
```

### Manual setup

```sh
git clone https://github.com/frankstallone/f4-skills.git
cd f4-skills
./install.sh
```

Keep the checkout where you installed it. The installer links each skill from
`~/.agents/skills/<name>` to the checkout and from `~/.claude/skills/<name>`
to the shared link. It stops if a destination already belongs to another entry.
To install one skill, create the same two links for that skill alone.

Run `git pull --ff-only` in the checkout to update the installed skills. Rerun
`./install.sh` after pulling a newly added skill.

## Credits

The [test-audit notice](skills/test-audit/LICENSE) credits the OpenClaw Foundation.

[Writing for Agents](skills/writing-for-agents/SKILL.md) draws on [Matt Pocock’s writing-for-agents](https://github.com/mattpocock/skills). See the [evaluation](evals/writing-for-agents/RESULTS.md) for the comparison.

[Prune UI](skills/prune-ui/SKILL.md) draws on [deslop-ui by gwevans](https://github.com/gwevans/skills/blob/main/skills/deslop-ui/SKILL.md) and [How to unslop your UI by gkurttech](https://x.com/gkurttech/status/2136014514784989589).
