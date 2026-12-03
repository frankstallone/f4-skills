# Typography

## Reuse the application's type hierarchy

Before styling a screen, open a comparable one in the application. Find an example of each role the new screen needs, including titles, headings, field labels, body copy, and secondary details where present. Trace each example to the component or shared style that supplies its size and weight. Reuse that source. Two roles can share a treatment when grouping or placement already makes their purpose clear.

Aim for five or fewer distinct font-size and font-weight combinations across a typical product screen. For example, 16 px regular and 16 px semibold count as two pairs, however many times each appears. Include text inside controls, badges, and other components when counting the rendered screen.

Compare the rendered roles with their counterparts on the reference screen. Investigate any mismatch, even when the total is under five. If a sixth pair appears, try an existing treatment first. Keep the extra pair only if you can name the distinction the reader would otherwise lose.

Render the actual words at the narrowest supported width. A short heading may read better with balanced lines. A long label needs room to wrap while keeping its relationship to its control clear.

When the task is to choose a new scale, the separate `typography-scale` skill supplies starting values and a width check. A screen that already has a usable scale can be reviewed on its own.

## Decide what the reader is comparing

Use tabular figures for a column of counts or times when stable digit widths help the eye compare rows. Try changing 10:19 to 10:20 and watch adjacent content. A monospace face can distinguish an identifier or a compact timestamp if the product uses that convention. A short status such as “Saved” can use the ordinary status text style.

Give quiet text enough contrast against the surface on which it actually appears. Try a long timestamp, a negative value, a unit, and enlarged text. Preserve the information that distinguishes one entry from another when choosing where to wrap or truncate. Check a hovered or selected row for jumps caused by a weight change.

Use typographic characters where their meaning matters, as in “2 × 3” or a range such as “4–6 days.” Preserve literal characters in identifiers and text the user needs to copy.
