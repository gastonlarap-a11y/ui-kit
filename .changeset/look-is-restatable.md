---
"@galarap/ui": minor
---

Everything that decides how a component looks is now a `--ui-*` property a host can restate, with the value the kit always drew as its default — nothing moves for an application that restates nothing (408 stories compared pixel by pixel before and after).

New properties in `tokens.css`: `--ui-border-width`, `--ui-border-width-thick`, `--ui-focus-ring-width`, `--ui-font-weight-medium`, `--ui-font-weight-semibold`, `--ui-disabled-opacity`, `--ui-hover-opacity`, `--ui-press-offset`, `--ui-control-padding-{sm,md,lg}`, `--ui-button-padding-{sm,md,lg}`, `--ui-control-gap`, `--ui-icon-size`, `--ui-indicator-size`, `--ui-switch-width`, `--ui-switch-height`, `--ui-surface-padding`, `--ui-surface-gap`, `--ui-popover-padding`, `--ui-popup-padding`, `--ui-item-padding-{x,y}`, `--ui-cell-padding-{x,y}` and `--ui-badge-padding-{x,y}`. `--ui-control-shadow` is read by Button, Input, Select, NumberField, OTPField and the typeahead inputs and is deliberately left undeclared: unset, a control sits on `--ui-shadow-sm` as before.

The classes changed with them — `border` is `border-(length:--ui-border-width)`, `font-medium` is `font-(--ui-font-weight-medium)`, `px-3` on an input is `px-(--ui-control-padding-md)` and so on. A `className` you pass still wins (`tailwind-merge` resolves each new form against its plain utility), but a test or a selector that matched one of the old class names on a kit element needs the new one.

`Switch`'s thumb is sized from the track instead of a fixed 18px, so a restated height or border keeps it round and its travel exact.
