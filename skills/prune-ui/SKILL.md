---
name: prune-ui
description: Simplify or deslop an existing app screen. Review or remove redundant copy, controls, and entire sections while preserving the paths people use.
---

# Prune UI

Walk through the task with realistic content. Follow project conventions, reuse existing components, and preserve the product’s identity. Keep reviews read-only.

## Prune individual elements

**Read the surrounding content.** In a list titled “Goals,” a “Goal” badge on every row repeats the heading. In search results that mix goals, tasks, and habits, keep the labels so people can tell the items apart.

Cut repetitive eyebrow labels, decorative button icons, and symbols that add no meaning. Use familiar terms consistently across screens.

**Verify claims.** Check figures against their sources. Flag unsupported claims and label sample data. Tie live indicators to confirmed activity. Check that they clear when activity ends or updates go stale.

**Try zero, one, and many.** If only zero changes the next step, signal whether work remains. Show counts that clarify a bulk action’s scope or reveal a partial list. If the total is unknown, “View all” can signal more.

**Emphasize the next step.** Put controls beside what they change. Keep routine follow-ups visible with less emphasis. Move an action into a menu only when feedback or observation confirms it’s infrequent for the affected roles. When unsure, leave it visible and flag the assumption.

Name the action and keep consequences beside it. “Issue refund” can replace “Submit” and its explanation. Keep “Refunds cannot be reversed.”

**Question extra steps.** Show essential context by default. Keep switches between useful views. If a simple choice opens a second dialog, try offering it inline. Preserve unsaved input.

**Check apparent duplicates.** Can each role reach the remaining control on narrow screens? After creating the first item, can someone still add the next?

## Review the whole screen again

On the second pass, consider removing entire sections. Which task would become harder, for whom, and in what state? If only one fact matters, move it where people act on it. For example, put “3 unassigned” beside “Assign rooms” and remove the remaining summary panel if no role needs it.

Remove headings, dividers, and navigation that lost their purpose. Group with type and spacing first. Where a heading suffices, remove the box and its extra inset. Keep rows closer together than sections. Remove accents that make equivalent items look different. Reserve prominent badges for exceptions that need attention.

Use the same control for equivalent choices. Distinguish immediate changes from those that require saving.

## Replay the task

Can people still tell where they are, what they can do, and what changed? Try affected interactions with keyboard and touch where supported. Preserve hit areas, visible focus, warnings, and Undo.

- If a row becomes a link, make that clear before hover. Keep independent controls outside the link.
- At narrow widths, toggle selection and expand the list. Check that controls stay put and scrollbars leave values readable.
- Opening an editor should close its menu. Dismissing it should restore focus.
- Slow the response. Check that placeholders match the layout, loading never looks empty, saved items stay in place, and failures leave a way to recover.

For reviews, show the smallest useful cut and the state that justifies it. For edits, try removing overrides before adding styles. Remove obsolete code, check affected uses of shared components, and report what you verified.
