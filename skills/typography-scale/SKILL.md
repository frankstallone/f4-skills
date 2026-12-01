---
name: typography-scale
description: Choose or adopt a typography scale using reference defaults for font size, line height, and letter spacing.
---

# Typography Scale

Use these triplets as a starting scale. Map the roles and sizes to the project's existing typography tokens. Preserve the exact font-size and line-height pairs when expressing line height as a unitless value by dividing line height by font size.

| Role | Font size (px) | Line height (px) | Letter spacing (em) |
| --- | ---: | ---: | ---: |
| Small | 12 | 16 | +0.02 |
| Body | 14 | 20 | 0 |
| Body | 16 | 24 | 0 |
| Body | 18 | 28 | 0 |
| Heading | 24 | 32 | −0.01 |
| Heading | 32 | 36 | −0.02 |
| Display | 40 | 44 | −0.025 |
| Display | 48 | 48 | −0.03 |
| Display | 64 | 64 | −0.035 |

## Check at the narrowest width

Render real copy in the project's font at the narrowest supported viewport or container for the affected content. Inspect wrapped headings for crowding between lines, clipping, and overflow. Pay particular attention to the 48 px and 64 px display styles, whose line heights equal their font sizes.

If the line height causes a problem, adjust it in the affected use and repeat the check. Keep the reference defaults above exact.
