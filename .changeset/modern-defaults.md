---
"@galarap/ui": minor
---

The default look is tighter and flatter, and `Badge` gains `appearance="soft"`.

Nine values changed in `tokens.css`, and no colour: corners are 6/8/12px instead of
8/10/14, a control sits on no shadow and no longer travels when pressed, `md` and `lg`
buttons and cards carry a little less padding, and a table's cells carry more. Every
control height is what it was.

`--ui-control-shadow` is now declared (`0 0 #0000`) instead of falling back in the
class, so a host restates it like any other property.

To keep the look of 0.10 and before, paste this once after the kit's import:

```css
:root {
  --ui-radius-sm: 8px;
  --ui-radius-md: 10px;
  --ui-radius-lg: 14px;
  --ui-press-offset: 1px;
  --ui-button-padding-md: 16px;
  --ui-button-padding-lg: 24px;
  --ui-surface-padding: 24px;
  --ui-cell-padding-x: 12px;
  --ui-cell-padding-y: 8px;
}
/* On both, so it resolves where the scheme changes. */
:root,
.dark {
  --ui-control-shadow: var(--ui-shadow-sm);
}
```

`<Badge appearance="soft">` tints the badge with its tone and keeps the page's ink,
the way `Alert` does. `solid` stays the default, so no existing badge changes.
