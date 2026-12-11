# @galarap/ui

[![npm](https://img.shields.io/npm/v/@galarap/ui?color=0a66d8&label=npm)](https://www.npmjs.com/package/@galarap/ui)
[![CI](https://github.com/gastonlarap-a11y/ui-kit/actions/workflows/ci.yml/badge.svg)](https://github.com/gastonlarap-a11y/ui-kit/actions/workflows/ci.yml)
[![license](https://img.shields.io/npm/l/@galarap/ui?color=555)](https://github.com/gastonlarap-a11y/ui-kit/blob/main/LICENSE)

Accessible React 19 components on [Base UI](https://base-ui.com) and Tailwind CSS v4 —
measured against WCAG 2.2 AA in every theme, and restyled through CSS custom properties
instead of class overrides.

**[Browse the components →](https://gastonlarap-a11y.github.io/ui-kit/)**

![Buttons, form controls, a data table and tabs from @galarap/ui, in light and dark themes across three brand palettes](https://raw.githubusercontent.com/gastonlarap-a11y/ui-kit/main/.github/assets/preview.png)

## Why this kit

- **Accessibility is tested, not claimed.** Every story runs in a real Chromium as an
  interaction test and an axe audit pinned to WCAG 2.2 AA, in all three brand palettes and
  both colour schemes. Every documented colour pair is measured for its contrast ratio.
- **It adapts to your design, not the other way round.** Colours, radii, type and control
  heights are `--ui-*` custom properties: restate them once and every component follows.
  Importing the kit never redefines a Tailwind default in your own markup.
- **It stays out of your way.** No font family, no icon dependency, no CSS reset. ESM-only
  and tree-shakeable, with `"use client"` boundaries intact for React Server Components.
- **53 components**, from `Button` and `Select` to `DataTable`, `Combobox` and `Toast`,
  plus ready-made organisms — `AppShell`, `CommandMenu`, `PageHeader`, `EmptyState` —
  and headless hooks (`useDataTable`, `useConfirm`, `useAppShell`, `useCommandMenu`)
  where the behaviour is worth keeping without the markup.
- **Whole pages to copy.** The docs site has four templates — a dashboard, settings, sign
  in and a CRUD list — each written against `@galarap/ui` exactly as your app would, with
  every state included: loading, empty, error and success.

> Status: pre-release. The public API is not stable until `1.0.0`; see the
> [changelog](https://github.com/gastonlarap-a11y/ui-kit/blob/main/CHANGELOG.md).

## Install

```bash
npm install @galarap/ui
```

Requires React 19.

## Usage

### With Tailwind CSS v4 (recommended)

Import the tokens and point Tailwind at the package, so your own build emits only the
utilities you actually render — no duplicated CSS, and your `className` overrides win naturally.

```css
/* app/globals.css */
@import "tailwindcss";
@import "@galarap/ui/tokens.css";
@source "../node_modules/@galarap/ui/dist";
```

### Without Tailwind

Import the precompiled stylesheet instead. It ships without preflight, so it will not
reset your application's base styles.

```ts
import "@galarap/ui/styles.css";
```

### Rendering a component

```tsx
import { Button } from "@galarap/ui";

export function Example() {
  return <Button className="w-full">Save</Button>;
}
```

## Theming

Both axes are plain HTML attributes, so they work in Server Components:

```html
<html data-theme="green" class="dark"></html>
```

| Attribute      | Values                                      |
| -------------- | ------------------------------------------- |
| `data-theme`   | `blue` (default), `green`, `purple`         |
| `class="dark"` | opts the subtree into the dark color scheme |

Either axis can also be scoped to a **subtree** instead of the whole document, so a
sidebar or a preview pane can carry its own brand or its own color scheme:

```tsx
<div className="dark">
  <div data-theme="purple">
    <Button>Scoped to this subtree only</Button>
  </div>
</div>
```

Put `data-theme` on the `.dark` element or anywhere inside it — that is the nesting
the tokens are written for.

One caveat worth knowing before you rely on it: components that render in a portal —
`Dialog`, `AlertDialog`, `Drawer`, `Select`, `Combobox`, `Autocomplete`, `Popover`,
`Tooltip`, `DropdownMenu`, `ContextMenu`, `NavigationMenu`, `PreviewCard`, `CommandMenu`
and `ConfirmProvider` — are attached to `<body>`, so they
resolve the theme on `<html>` rather than the subtree their trigger sits in. Scoped
theming applies to in-place components; popups follow the document.

All 53 components are rendered in all six brand/scheme combinations on every test run, so
a contrast regression in any of them fails CI. axe runs pinned to WCAG 2.2 AA, and every
documented token pair is measured against its WCAG ratio in all six combinations.

## Adopting the kit in an app with its own tokens

Importing `tokens.css` adds the kit's colour utilities to your Tailwind build and changes
nothing else: it never redefines a Tailwind default, so the `rounded-md`, `text-sm`,
`shadow-sm` and `ease-out` in your own markup keep Tailwind's values after you install
the kit. `Guides/Host` measures that.

Everything the components read is a `--ui-*` custom property, so an application that
already has a design system of its own adopts the kit by restating those properties once
instead of restyling each call site:

```css
@import "tailwindcss";
@import "@galarap/ui/tokens.css";
@source "../node_modules/@galarap/ui/dist";

/* After the import, so it wins on order. */
:root {
  /* Colour: point the kit at your own palette. */
  --ui-canvas: var(--app-background);
  --ui-surface: var(--app-surface);
  --ui-surface-overlay: var(--app-surface-raised);
  --ui-fg: var(--app-text);
  --ui-fg-muted: var(--app-text-muted);
  --ui-border: var(--app-border);
  --ui-accent: var(--app-accent);
  --ui-accent-fg: var(--app-on-accent);

  /* Scale: a denser application restates it, and every control follows. */
  --ui-control-height-sm: 28px;
  --ui-control-height-md: 32px;
  --ui-radius-md: 6px;
  --ui-text-sm: 13px;
  --ui-text-sm--line-height: 20px;
}
```

| Group  | Properties                                                                                                                                                                                                                                                                                                                                    |
| ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Colour | `--ui-canvas`, `--ui-surface`, `--ui-surface-overlay`, `--ui-muted`, `--ui-muted-fg`, `--ui-fg`, `--ui-fg-muted`, `--ui-border`, `--ui-border-strong`, `--ui-ring`, `--ui-scrim`, `--ui-accent`, `--ui-accent-hover`, `--ui-accent-fg`, `--ui-danger`, `--ui-danger-fg`, `--ui-success`, `--ui-success-fg`, `--ui-warning`, `--ui-warning-fg` |
| Scale  | `--ui-control-height-sm\|md\|lg`, `--ui-radius-sm\|md\|lg`, `--ui-text-xs\|sm\|base\|lg` (each with `--line-height`; `lg` also `--letter-spacing`), `--ui-shadow-sm\|md\|lg`, `--ui-focus-ring-offset`                                                                                                                                        |
| Motion | `--ui-duration-fast\|base\|slow`, `--ui-ease-out`                                                                                                                                                                                                                                                                                             |

Three things to know:

- **Contrast becomes yours.** The kit measures its own palette in every combination; once
  you point the colours at yours, those guarantees describe the kit's values, not your
  application's.
- **Restate on the element your theme writes to.** A `var()` inside a custom property
  resolves on the element that declares it, and descendants inherit the result. A bridge
  on `:root` therefore follows a theme that rewrites `--app-*` on `<html>` at run time
  with no extra code — but not one that rewrites them on a nested element; restate the
  bridge on that element too.
- **Overriding with `className` goes through `tailwind-merge`,** which only knows
  Tailwind's own scales. A utility from your own `@theme` such as `text-ui` is read as a
  _colour_ and would drop the component's text colour instead of its size; write the
  size as `text-(length:--app-text-ui)`, or restate the `--ui-*` property instead.

## Development

Requires Node 24 (see `.nvmrc`); the published package supports Node ≥ 20.19.

```bash
npm ci
```

```bash
npm run build           # tsup (no-bundle) + tsc declarations + Tailwind CLI
npm run test            # stories as interaction tests + axe, in a real browser
npm run storybook       # docs site on :6006
npm run build-storybook # what the Pages deployment publishes
npm run typecheck
npm run lint
npm run format          # prettier, incl. Tailwind class sorting inside tv() and cn()
npm run changeset       # required for any change under src/
npm run pack-check      # build, then validate the real tarball with publint + attw
npm run check:tarball   # assert nothing but dist/ ever ships
```

### Project structure

- `src/components/<name>/` — component, its stories and a one-line barrel
- `src/lib/` — internal helpers; `cn` and the composites' hooks are public
- `src/styles/tokens.css` — the public token entrypoint, shipped uncompiled
- `.storybook/` — docs-only helpers, kept out of `src/` so they never ship
- `.storybook/templates/` — the template pages; their stories live in `src/templates/`

`pack-check` and `check:tarball` are the gates that matter: they pack the package exactly
as npm would, verify module and type resolution against that artifact, and fail if
anything beyond the intended files made it in.

## License

MIT © Gaston Lara
