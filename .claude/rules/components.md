---
paths:
  - "src/components/**/*.tsx"
  - "src/lib/**/*.{ts,tsx}"
  - "src/index.ts"
---

# Component authoring

Every rule below holds for all 65 components today. Breaking one is a regression, not a
style preference.

- **`"use client"` if and only if the file imports `@base-ui/react` or holds state.**
  Presentational components (button, badge, card, alert, table, skeleton,
  pagination) stay server-renderable and must not get the banner; anything wrapping Base UI
  must, and so must anything calling `useState`/`useEffect` — a hook in `src/lib/` included.
  Receiving an `onClick` is not holding state: `Button` takes handlers and stays a server
  component, because the caller's own client boundary is what makes them work.
- **A `data-*:` variant goes on the element that carries the attribute.** Base UI sets a
  part's state on that part — `data-panel-open` on `Accordion.Trigger`, not on the icon
  inside it — and a class that never matches fails nothing: `Tabs` and `Accordion` both
  shipped an indicator that never moved. A child asks its group
  (`group-data-panel-open/accordion-trigger:`). `Guides/States` checks every variant
  against Base UI's own list for the part; an attribute Base UI sets without listing goes
  into `MEASURED` there, with the version it was read on.
- **A form control shows `invalid` on its own boundary**, in `--ui-danger`, not only on
  the `FieldLabel`. `InvalidIsVisibleOnEveryControl` in `Guides/States` holds one invalid
  `Field` per control; a new control joins it.
- **Every rendered element carries `data-slot="<component>-<part>"`** (the root is just
  `<component>`). It is the documented way consumers target parts from outside, so it is
  public API — do not drop or rename one without a changeset.
- **A control that can sit in a row takes `size: sm | md | lg`** — 32/36/44px through
  `h-(--ui-control-height-sm|md|lg)`, never a literal `h-9`, so a host that restates the
  scale moves every control together; `md` is the default, declared as a `tv()` variant in
  the component itself so Tailwind's scanner and Prettier's class sorter both see literal
  strings. `Guides/Sizing` measures the real boxes
  and fails if one drifts. Not every control qualifies: `Switch`'s thumb travel is
  hand-computed from its track, `NumberField`'s stepper is square only by coincidence with
  its group height, and `Checkbox`/`Radio` are sized against the text beside them. Giving
  those a `size` would mean recomputing geometry per step, not swapping a height.
  Watch the native `size` attribute: `<input size>` is a character width, so wrapping
  `ComponentProps` needs `Omit<…, "size">` or the variant is a type error.
  `Toolbar` is the deliberate exception in the other direction: its items are fixed at the
  `sm` height and take no `size`, because a toolbar is one dense row of actions with no
  second size to be. That is a contract rather than a coincidence only because
  `ToolbarItemsAreFixedAtSmall` in `Guides/Sizing` measures it next to a `Button size="sm"`.
- **Logical properties, not physical ones.** `ps-*`/`pe-*`, `ms-*`/`me-*`, `inset-s-*`/
  `inset-e-*`, `border-s`/`border-e`, `rounded-s-*`/`rounded-e-*`, `text-start`/`text-end`.
  Three things have no logical form and need an explicit `rtl:` variant instead — a
  `translate-x`, an entry animation that slides from an edge, and a glyph that means
  previous/next. `space-x-*` is not one of them: Tailwind v4 compiles it to
  `margin-inline-*`, and an `rtl:space-x-reverse` on top pushes the first child out of
  its box. `Guides/Direction` asserts the swap; a `pr-*` slipping back in fails there.
- **`tv()` only when the component has real variants**, exported as `<name>Variants`
  alongside the component. Otherwise compose classes with `cn()` from `src/lib/cn.js`.
  A consumer's `className` must always win: it is the last argument to `tv()`/`cn()`.
- **`ref` is a plain prop, never `forwardRef`** (React 19). Declare `ref?: Ref<T>` only on
  components that render their own DOM element; Base UI wrappers inherit it through
  `ComponentProps<typeof Base.X>` and must not redeclare it.
- **Relative imports carry the `.js` extension.** `nodenext` enforces it, and it is what
  keeps the no-bundle output valid ESM.
- **Named exports only.** No `export default` outside Storybook files.
- **Every public export carries JSDoc with an `@example`** showing the real usage, plus any
  accessibility contract the consumer must honor (e.g. a `Dialog` always needs a
  `DialogTitle`).
- **An atom never imports another component.** The only allowed internal import is
  `src/lib/`. If two atoms need to share markup or classes, the shared piece moves to
  `src/lib/` (see `popup-classes.ts`, shared by `Combobox` and `Autocomplete`, or
  `composed-class-name.ts`, shared by every trigger that takes `render`); otherwise
  the composition happens in the consuming story. This holds for 59 of the 65 components
  — assume you are writing an atom unless you decided otherwise on purpose.
- **A composite may compose atoms, and owes them a headless hook.** Its behaviour lives in
  `src/lib/<name>.ts` with no JSX and is exported from the barrel, so a consumer who wants
  different markup keeps the logic. `DataTable` + `useDataTable` is the exemplar, and
  there are six: `confirm`, `data-table`, `pagination`, `app-shell`, `command-menu`,
  `date-picker`. The Storybook categories (`Atoms`/`Molecules`/`Organisms`) are a
  separate axis and do not track this: `PageHeader` and `EmptyState` are `Organisms/`
  that import nothing.
- **Never impose color on a part that can be composed through `render`.** Base UI merges
  the wrapper's class string with the composed component's, `tailwind-merge` only sees the
  wrapper's, and the wrapper wins — a `danger` button inside a `Toolbar` ended up with the
  toolbar's foreground on its red background at 3.26:1. Either style nothing (as
  `DialogTrigger` does) or drop your own classes when `render` is present (as
  `ToolbarButton` does).
- **No look literal in a component.** `border`, `outline-2`, `ring-2`, `font-medium`,
  `disabled:opacity-50` and `active:translate-y-px` are written as their property —
  `border-(length:--ui-border-width)`, `outline-(length:--ui-focus-ring-width)`,
  `font-(--ui-font-weight-medium)`, `opacity-(--ui-disabled-opacity)` — and `Guides/Look`
  fails on the literal. The padding of a control, a surface, a list item, a table cell or
  a badge, the gap inside a control, a glyph's box and an indicator's are properties too
  (`px-(--ui-control-padding-md)`, `p-(--ui-surface-padding)`, `size-(--ui-icon-size)`);
  those cannot be told from layout by spelling, so `Guides/Host` measures them. See the
  tokens rule for which is which.
- Anything added under `src/` ships in the package: tsup builds every module there. Helpers
  that exist only for the stories belong in `.storybook/`, and the documentation in
  `site/`.
- An `aria-label` on something that shows text must contain that text (SC 2.5.3, which
  axe-core checks since 4.14): someone who speaks to their device says what they see.
  Prefer naming the control from its own content — a word hidden from the eye with
  `sr-only` still names it — and keep `aria-label` for controls that show no text at all.
- New or changed export → add it to `src/index.ts` and write a changeset.
