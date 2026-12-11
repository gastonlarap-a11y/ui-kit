---
"@galarap/ui": minor
---

Control heights and the focus-ring offset are now custom properties a host can restate.

`--ui-control-height-sm|md|lg` (32/36/44px, unchanged) are the three steps of the `size`
prop. `Button`, `Input`, `SelectTrigger`, `Toggle`, `NumberField`, the typeahead input
group of `Combobox` and `Autocomplete`, and `Toolbar`'s fixed-`sm` items all read them, so
an application with a denser design writes

```css
:root {
  --ui-control-height-sm: 24px;
  --ui-control-height-md: 28px;
  --ui-control-height-lg: 36px;
}
```

once, and every control moves together and keeps lining up with the others.
`RestatedScaleMovesEveryControl` in `Guides/Sizing` measures exactly that, and fails if a
control goes back to a hard-coded height.

`--ui-focus-ring-offset` (2px, unchanged) is the gap between a focused control and its
2px outline, for hosts whose focus ring sits flush against the control. The inset outlines
of the input group's own buttons stay at 1px.

Nothing renders differently with the defaults.
