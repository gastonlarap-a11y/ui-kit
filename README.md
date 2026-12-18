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

- **Accessibility is tested, not claimed.** Every story runs in a real Chromium, Firefox and
  WebKit as an interaction test and an axe audit pinned to WCAG 2.2 AA, in all three brand palettes and
  both colour schemes. Every documented colour pair is measured for its contrast ratio.
- **It adapts to your design, not the other way round.** Colours, radii, type and control
  heights are `--ui-*` custom properties: restate them once and every component follows.
  Importing the kit never redefines a Tailwind default in your own markup.
- **It stays out of your way.** No font family, no icon dependency, no CSS reset. ESM-only
  and tree-shakeable, with `"use client"` boundaries intact for React Server Components.
- **66 components**, from `Button` and `Select` to `DataTable`, `Combobox` and `Toast`,
  plus ready-made organisms — `AppShell`, `CommandMenu`, `PageHeader`, `EmptyState` —
  charts drawn with no charting library (`BarChart`, `LineChart`, `DonutChart`,
  `Sparkline`), a `Calendar` and a `DatePicker` with no date library, and headless
  hooks (`useDataTable`, `useConfirm`, `useAppShell`, `useCommandMenu`, `useCarousel`,
  `useCalendar`, `useDatePicker`) where the behaviour is worth keeping without the
  markup.
- **Whole pages to copy.** The docs site has ten templates — a dashboard, a CRUD list,
  settings, the four authentication pages (sign in, sign up, forgot and reset password),
  a record's detail, team and roles, billing and plans — each written against
  `@galarap/ui` exactly as your app would, with every state included: loading, empty,
  error and success.

> Status: pre-release. The public API is not stable until `1.0.0`; see the
> [changelog](https://github.com/gastonlarap-a11y/ui-kit/blob/main/CHANGELOG.md).

## Install

```bash
npm install @galarap/ui
```

Requires React 19 and, for the Tailwind path, Tailwind CSS 4.3 or newer.

**Browsers.** Each colour is declared once with `light-dark()`, so the kit needs a browser
that has it: Chrome and Edge 123, Firefox 120, Safari 17.5 (all since May 2024). In an
older one its colours do not resolve.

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

### Popups

Dialogs, menus and tooltips render into `<body>`. Give the element your application
renders into a stacking context of its own, as Base UI recommends, so a `z-index` in your
page never paints over them:

```css
#root {
  isolation: isolate;
}
```

### Rendering a component

```tsx
import { Button } from "@galarap/ui";

export function Example() {
  return <Button className="w-full">Save</Button>;
}
```

## Documentation

Everything else lives on the [documentation site](https://gastonlarap-a11y.github.io/ui-kit/),
which is itself built with the kit and reads in English or Spanish:

- [Getting started](https://gastonlarap-a11y.github.io/ui-kit/guides/getting-started/) — styles, Server Components, overriding a component
- [Theming](https://gastonlarap-a11y.github.io/ui-kit/guides/theming/) — three brands and two schemes, on the document or a subtree
- [Customization](https://gastonlarap-a11y.github.io/ui-kit/guides/customization/) — move the `--ui-*` scale live and copy the result
- [Adopting in an existing app](https://gastonlarap-a11y.github.io/ui-kit/guides/adoption/) — bridge the kit to tokens you already have
- One page per component, with running examples, their source and the props read from the types

## Development

Requires Node 24 (see `.nvmrc`); the published package supports Node ≥ 20.19.

```bash
npm ci
```

```bash
npm run build           # tsup (no-bundle) + tsc declarations + Tailwind CLI
npm run test            # stories as interaction tests + axe, in a real browser
npm run site            # the documentation site, with hot reload
npm run build-site      # what the Pages deployment publishes
npm run storybook       # the test bench on :6006: watch and debug a story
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
- `site/` — the documentation site: an application that imports `@galarap/ui` as yours
  would. Its examples (`site/examples/`) and templates (`site/templates/`) are the files
  the pages run and print; their tests are stories in `src/site/` and `src/templates/`
- `.storybook/` — the test bench's configuration and story helpers. Both folders sit
  outside `src/`, so neither ships

`pack-check` and `check:tarball` are the gates that matter: they pack the package exactly
as npm would, verify module and type resolution against that artifact, and fail if
anything beyond the intended files made it in.

## License

MIT © Gaston Lara
