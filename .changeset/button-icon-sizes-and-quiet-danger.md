---
"@galarap/ui": minor
---

`Button` gains glyph-only sizes and a quiet destructive variant.

**`size="icon-sm" | "icon-md" | "icon-lg"`.** Squares whose side is the height of the
matching step, so a glyph-only button lines up with the text buttons beside it, and
follows `--ui-control-height-*` when a host restates the scale. It has no visible label,
so it needs an `aria-label`. While `loading`, the spinner takes the glyph's place instead of
sitting next to it, so the square does not grow.

```tsx
<Button size="icon-sm" variant="ghost" aria-label="Delete row">
  <TrashIcon aria-hidden />
</Button>
```

**`variant="danger-ghost"`.** Danger-coloured text with no fill, and a 10% danger wash on
hover — for the delete in a table row or the remove beside a list item, where a filled red
button would shout louder than the screen's actual primary action. `Guides/Tokens` now
measures `--ui-danger` as ink: the tightest pair is 5.18:1, on canvas, against the 4.5:1
floor.
