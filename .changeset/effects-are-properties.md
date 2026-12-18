---
"@galarap/ui": minor
---

Translucency and blur are properties, off unless you ask: `--ui-overlay-backdrop`, `--ui-scrim-backdrop`, `--ui-bar-backdrop` and `--ui-bar-opacity`.

An application whose window is translucent, or whose design frosts what floats, had no way to say so short of a class on every popup. Four properties now carry it, and their defaults are what the kit always drew, so nothing changes until one is restated:

| Property                | Default     | What it is                                                                                                                                                                                                   |
| ----------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `--ui-overlay-backdrop` | `none`      | The `backdrop-filter` of everything that floats: `Dialog`, `AlertDialog`, `Drawer`, `Popover`, `PreviewCard`, `NavigationMenu`, the menus, `Select`, `Combobox`, `Autocomplete`, `Toast`, a chart's readout. |
| `--ui-scrim-backdrop`   | `none`      | The `backdrop-filter` of the veil behind a `Dialog`, an `AlertDialog` and a `Drawer`.                                                                                                                        |
| `--ui-bar-backdrop`     | `blur(8px)` | The `backdrop-filter` of `AppShellHeader`, which was a literal.                                                                                                                                              |
| `--ui-bar-opacity`      | `85%`       | How opaque that header is over what scrolls under it, which was a literal too.                                                                                                                               |

Frosted popups are a filter and a surface the page shows through:

```css
:root {
  --ui-overlay-backdrop: blur(20px) saturate(1.6);
  --ui-surface-overlay: light-dark(
    oklch(1 0 0 / 0.72),
    oklch(0.26 0.01 258 / 0.72)
  );
}
```

A header with no effect at all is `--ui-bar-backdrop: none` and `--ui-bar-opacity: 100%`.

Text on a translucent surface is only as readable as what is behind it: the contrast the kit measures is against the opaque token. Put the effect back to `none` and the surface back to opaque under `@media (prefers-reduced-transparency: reduce)` for the people who asked their system for that.

A class of your own still wins, as everywhere else: `className="backdrop-blur-sm"` on one of these parts replaces the property there. `cn` learned that the two conflict — the kit's class writes the whole `backdrop-filter`, and unmerged it would have dropped yours in silence.
