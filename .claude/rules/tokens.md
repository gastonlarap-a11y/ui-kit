---
paths:
  - "src/styles/**"
---

# Design tokens

`tokens.css` ships verbatim as `@galarap/ui/tokens.css`. It is **not** compiled: the
consumer's own Tailwind build processes its `@theme` blocks, which is what exposes the
tokens as utilities inside the consuming app. Anything that assumes a build step here
breaks that.

- **Never declare a Tailwind default key.** `@theme` here is merged into the host's own
  theme, so `--radius-md`, `--shadow-sm`, `--text-sm` or `--ease-out` would not add a kit
  scale next to Tailwind's — they would replace it and restyle the host's own markup (an
  application with 238 `rounded-md` measured the jump from 6px to 10px). Only the colour
  names, which Tailwind's palette does not have, live in `@theme`. Every scale is a plain
  `--ui-*` property on `:root`, consumed as `rounded-(--ui-radius-md)` and the like, and a
  host restates it to match its own density. `Guides/Host` measures both halves.
- **`@theme inline` is load-bearing.** It keeps the utilities pointing at the custom
  properties instead of inlining their values at build time; without `inline`, runtime theme
  switching stops working.
- **A colour is declared once, as `light-dark(light, dark)`.** The scheme is the
  platform's `color-scheme`, which `.dark` and `.light` set and a host can set itself
  (`color-scheme: light dark` on `html`, or the `<meta>` of the same name, follows the
  system with no script). `light-dark()` is not resolved where it is declared: it travels
  down as written and resolves on the element that paints with it, so one declaration on
  `:root` is right inside a nested `.dark` and inside a `.light` within it.
  `ASubtreeHasItsOwnScheme` in `Guides/Tokens` holds that in the three engines. Tailwind
  does not lower the function, so the kit's floor is Chrome 123, Firefox 120, Safari 17.5.
- **Never a `.dark { --ui-… }` block.** A second value for the dark scheme is the second
  argument of the `light-dark()` that is already there. A block per scheme is what the
  file had — six of them, brand × scheme — and every colour had to be kept in step in two
  places by hand.
- **The `var()` trap is still there for everything that is not a colour.** A `var()`
  inside a custom property resolves on the element that _declares_ it, so
  `--ui-surface: oklch(0.98 0.004 var(--ui-hue))` written once on `:root` makes a nested
  `[data-theme]` inherit the already-resolved colour and change nothing. That is why the
  brand's neutrals are literals in each of the three `[data-theme]` blocks instead of one
  formula over a hue. Do not "DRY it up".
- **Both axes must be scopeable to any subtree**, not just `<html>`: the brand because
  its tokens sit on `[data-theme]`, the scheme because `color-scheme` is inherited and
  `light-dark()` reads it where it paints.
- **`:root` declares no `color-scheme`.** Light is the browser's default; declaring it
  would override a host that asked for `light dark`, which is how it follows the system.
- **The scheme classes are written `.dark, :root.dark` (and `.light, :root.light`).** A
  host's `:root { color-scheme: light dark }` weighs what a bare class weighs and, after
  the kit's import, won on order: the class on `<html>` did nothing. Keep the `:root.`
  twin; `AClassOnTheDocumentOutranksTheHostsScheme` in `Guides/Tokens` fails without it.
- **Portalled components are the exception, and it is not fixable in CSS.** `Dialog`,
  `AlertDialog`, `Drawer`, `Select`, `Combobox`, `Autocomplete`, `Popover`, `Tooltip`,
  `DropdownMenu` and `ConfirmProvider` render into `<body>`, so they resolve the theme of
  `<html>` and ignore the `[data-theme]` / `.dark` / `.light` subtree their trigger sits in. Verified
  by `PortalledDialogFollowsTheDocumentTheme` in `confirm.stories.tsx`. Scoped theming is
  for in-place components; an app that themes per subtree _and_ needs matching popups has
  to pass Base UI's `container` prop, which the kit does not surface today.
- **A look is a property, a layout is a class.** What a host with its own design system
  would want to change — a border or focus-ring width, a weight, a control's padding, an
  indicator's box, a surface's padding — is a `--ui-*` property here whose default is the
  value the kit draws; what only arranges (`flex`, `min-w-0`, the gap between a label and
  its field) stays a utility in the component. A new look property gets a line in `LOOK`
  in `Guides/Host`, which restates it on the document and measures the element it must
  reach, and a slider in `site/guides/customization.tsx`.
- **`--ui-control-shadow` is `0 0 #0000`, not `none`.** Controls are flat, and a
  transparent shadow rather than `none`, which would void the whole box-shadow list
  Tailwind composes, a ring included. A host that wants the shadow back writes
  `--ui-control-shadow: var(--ui-shadow-sm)` once on `:root` — the block the
  Customization guide prints. That used to need `:root, .dark`, because the shadow's
  colour was resolved where the alias was declared; its colour is a `light-dark()` now,
  and resolves on the control.
- **An effect is a property too, and off unless the kit always drew it.**
  `--ui-overlay-backdrop` (what floats) and `--ui-scrim-backdrop` (the veil) are `none`;
  `--ui-bar-backdrop` is `blur(8px)` and `--ui-bar-opacity` `85%`, what `AppShellHeader`
  drew as literals. Each is a whole `backdrop-filter` value, consumed as
  `backdrop-filter-(--ui-overlay-backdrop)` — never `backdrop-blur-*` in a component.
  Whatever paints `bg-surface-overlay` or `bg-scrim` carries its filter in the same
  string (`EveryLayerCarriesItsEffect` in `Guides/Look`): a host makes the surface
  translucent, and one that painted it without the filter would show the page through,
  sharp. `HostCanRestateTheEffects` in `Guides/Host` measures each on its element.
- **A default changes with a preset that restores it.** The values of 0.11 (radii of
  6/8/12px, flat controls, no press offset) replaced the ones the kit drew before, and the
  old look stayed as the `Classic` preset in `site/guides/customization.tsx`, with its CSS
  block in the changeset. `CustomizationKeepsTheClassicLook` holds that the block still
  draws it.
- **Contrast is measured, not recomputed by hand.** `Guides/Tokens`
  (`src/docs/tokens.stories.tsx`) paints every documented pair in all six combinations and
  asserts its WCAG ratio, so a colour edit that drops one below the floor fails the run.
  Add the pair there when you add a token, and record the new tightest ratio in the
  changeset. Do not trust arithmetic over the measurement: several accents sit outside the
  sRGB gamut and the browser gamut-maps them, so a calculated ratio and a painted one can
  disagree.
- **Five series colours, and no sixth.** `--ui-chart-1…5` are the same five hues for
  every brand — blue, orange, purple, green, magenta — in a cycle each brand starts at
  its own, with steps of their own in dark. They were picked with a validator, not by
  eye: each clears 3:1 on `--ui-surface` and `--ui-canvas` (`Guides/Tokens` paints all
  sixty pairs; the tightest is 3.23:1) and any two stay apart under simulated
  protanopia and deuteranopia. Changing one step means running both again. They are
  for marks only — text never wears a series colour — and a chart given a sixth
  series throws instead of inventing a hue.
- **Two border tokens, and the difference is not cosmetic.** `--ui-border-strong` is for
  the edge of the thing you click or type into, where SC 1.4.11 asks 3:1 — inputs,
  textareas, checkboxes, radios, the switch track, the select trigger, the OTP boxes, the
  number-field perimeter, the typeahead input group, the `outline` button.
  `--ui-border` is the hairline for what groups, separates or frames: separators, table
  rules, the card outline, popup edges, container borders, the number field's internal
  divider. Darkening the single token instead would have hit `Separator`, which paints
  nothing else, and turned the number field into a visible three-cell grid.
- **Elevation is scheme-aware, and has three tiers.** `--ui-canvas` < `--ui-surface` <
  `--ui-surface-overlay`. A black shadow is invisible on a dark surface, so there the lift
  comes from each tier being lighter than the one below; in light mode `surface` and
  `surface-overlay` are both white and the shadow does the work. Portalled popups use
  `bg-surface-overlay`, in-place surfaces use `bg-surface`.
- **Timings are tokens so reduced motion is one media query.** `--ui-duration-fast|base|slow`,
  consumed as `duration-(--ui-duration-base)` — Tailwind v4 has no `--duration-*` namespace,
  so there is no `duration-base` utility to reach for. Under
  `prefers-reduced-motion: reduce` all three collapse to **1ms, never 0**: Base UI unmounts
  a popup when its transition ends, and a zero duration can skip the event and strand it.
- **No font family, ever.** The kit inherits the host application's; shipping one would
  force every consumer to download it. `--ui-font-mono` is not an exception but the same
  rule for monospace: `Code` reads it, and its default is the host's own `--font-mono`
  (`var(--font-mono, ui-monospace, monospace)`). It names no typeface.
- `compiled.entry.css` is the precompiled fallback for non-Tailwind consumers. It must stay
  preflight-free — a component library does not reset its host's base styles.
