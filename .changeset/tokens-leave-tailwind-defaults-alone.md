---
"@galarap/ui": minor
---

Importing `@galarap/ui/tokens.css` no longer restyles the application around the kit.

**What was wrong.** The file goes through the host's own Tailwind build, and its `@theme`
blocks declared `--radius-sm/md/lg`, `--shadow-sm/md/lg`, `--text-xs` through `--text-2xl`
and `--ease-out` — Tailwind's own keys. That did not add the kit's scale next to
Tailwind's, it replaced it: every `rounded-md` the host had written for its own markup
went from 6px to 10px, every `rounded-lg` from 8px to 14px, and `text-sm`, `shadow-sm`
and `ease-out` changed the same way. A real application measured 238 `rounded-md` and 72
`rounded-lg` that would have moved. `:root { color-scheme: light }` also overrode a host's
own `color-scheme: light dark`.

**What changed.** The scale moved into plain custom properties that only the kit's
components read — `--ui-radius-sm|md|lg`, `--ui-shadow-sm|md|lg` (unchanged names),
`--ui-text-xs|sm|base|lg` with their `--line-height` and `--letter-spacing`, and
`--ui-ease-out` — consumed as `rounded-(--ui-radius-md)`,
`text-(length:--ui-text-sm)/(--ui-text-sm--line-height)` and so on. `tokens.css` keeps
only the colour utilities in `@theme` (`bg-surface`, `text-fg-muted`, `border-border-strong`,
…), which are names Tailwind's palette does not have. `:root` no longer sets
`color-scheme`; `.dark` still does. No component changes size, radius, type or motion —
`Guides/Host` measures both halves.

**Migrating.** Only markup of your own that relied on the old redefinitions is affected:
a `rounded-md` that was meant to match the kit's 10px now gets Tailwind's 6px. Write
`rounded-(--ui-radius-md)`, `shadow-(--ui-shadow-md)` or
`text-(length:--ui-text-sm)/(--ui-text-sm--line-height)` to keep the kit's value.
`text-xl` and `text-2xl` had no kit consumer and have no `--ui-*` replacement.

**New: the scale is restatable.** Because the values are custom properties, a host with a
denser design restates them in one `:root` block — `--ui-radius-md: 6px;
--ui-text-sm: 13px;` — and the components follow without a `className` per call site.
