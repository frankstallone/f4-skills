---
name: design-engineering
description: Use when building or reviewing product UI to decide how components, layout, copy, and interaction states should work together for the person using it.
---

# Design engineering

Start with the task someone came to do. A person scanning a queue for the hundredth time needs to compare rows quickly. A person about to delete a record needs room to read what will happen. Those two screens can use the same components and still call for different density, emphasis, and motion.

1. **Inspect a comparable interaction.** Find the closest working screen in the project. Read the components and tokens it actually uses. Identify the convention a returning user would expect and the specific difficulty, if any, that justifies a departure.
2. **Choose the patterns the task needs.** Use the references below for the design decision. Use the host project for component APIs, visual tokens, input conventions, and platform behavior. Where the project has no pattern, start with the platform control that already supplies the needed interaction.
3. **Exercise the result.** Follow the user's path with real content. Check the transition at which they might lose their place, miss feedback, or act on the wrong item. For a review, point to that moment and explain its consequence. For an implementation, report what you exercised and what you observed.

   For example, a blank list can have several causes. On a first visit, check that the user can create the first item. When a filter hides every item, check that they can clear the filters. When the list fails to load, check that they can retry the request.

| When deciding how to… | Read |
| --- | --- |
| Simplify a control before adding explanatory text, or decide whether to show a count | [Interface copy](references/copy.md) |
| Place form errors, handle leaving a pending save, or check fields on touch devices | [Forms](references/forms.md) |
| Reuse the application's type hierarchy, audit size and weight combinations, or compare changing values | [Typography](references/typography.md) |
| Assign emphasis or communicate status across appearances | [Color](references/colors.md) |
| Choose density, group content, or keep controls stable as content arrives | [Spacing and layout](references/spacing-layout.md) |
| Decide whether a transition earns its time in a repeated task | [Motion](references/animations.md) |
| Support touch, keyboard, focus, announcements, or time-limited feedback | [Accessibility](references/accessibility.md) |
| Decide whether a symbol helps someone recognize an action or state | [Iconography](references/iconography.md) |
