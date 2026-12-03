# Accessibility

## Reach and operate

Try the task with the input methods the product supports. On touch, enlarge the hit area around small glyphs and leave enough separation to hit adjacent actions independently. For a web touch interface, 44 CSS pixels is a useful design target. Use the platform's own units and conventions elsewhere. Try the task without hover. Preserve scrolling and zoom when adding a custom gesture.

With a keyboard, follow the reading order through the controls. Check that focus stays visible against each surface and that a sticky bar does not cover it. When a modal opens, place focus where the user can begin or understand the task. Keep focus within it while open and return focus to the trigger on dismissal, or to the next logical control if the trigger has gone.

## Understand changes

Prefer controls with built-in roles and keyboard behavior. Give icon controls accessible names, keep headings meaningful, and associate labels and errors with their fields. Use the platform's status announcement for routine updates and reserve interruptions for messages the person needs immediately. Verify what a screen reader actually announces when possible.

A tooltip can explain a control on focus or hover. Keep essential instructions available to touch users. For adjacent toolbar controls, a short initial delay can prevent accidental tooltips while subsequent hints appear promptly. For submenus, test moving diagonally from the trigger into the submenu.

Keep an actionable notice available long enough to use. For a timed Undo action, pause the countdown while the app is in the background and allow manual dismissal. Test leaving and returning during the timer.

Inspect text, focus indicators, and control boundaries against their rendered backgrounds. Verify status remains understandable without color, enlarged text still exposes the action, and the reduced-motion setting retains feedback. Report which input methods and assistive technologies you actually exercised.
