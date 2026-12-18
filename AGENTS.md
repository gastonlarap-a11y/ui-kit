# @galarap/ui

Accessible React component library on Base UI + Tailwind CSS v4. ESM-only, published to
npm as `@galarap/ui`, documented by a site of its own, built with the kit, on GitHub Pages.

## Layout

- `src/components/<name>/` — `<name>.tsx` + `<name>.stories.tsx` + `index.ts`, re-exported from `src/index.ts`
- `src/lib/` — helpers; `cn` and the hooks that hold a component's behaviour
  (`useDataTable`, `useConfirm`, `useAppShell`, `useCommandMenu`, `useCarousel`,
  `useCalendar`, `useDatePicker`) are public, and so are the two chart types of
  `chart-scale.ts`; `icons.tsx`, `popup-classes.ts`, `composed-class-name.ts`,
  `use-shortcut.ts`, `calendar-dates.ts` and `chart-frame.tsx` (the plot `BarChart` and
  `LineChart` share) never ship in the barrel
- `src/styles/tokens.css` — the public token entrypoint, shipped uncompiled on purpose
- `site/` — the documentation site: a Vite application that imports `@galarap/ui` exactly
  as a consumer would (an alias in `vite.config.ts` and `paths` in `tsconfig.json` point
  that at `src/index.ts`). It lives outside `src/` because tsup builds every `src/**`
  module. Nothing in it is package API
  - `site/examples/<component>/<example>.tsx` — one file per example; the component's page
    runs it and prints it, so what is copied is what ran. `manifest.ts` orders them
  - `site/templates/` — the ten whole pages to copy (Dashboard, CRUD list, Settings, the
    four authentication pages, Record detail, Team and roles, Billing and plans). A link
    out of a template is a prop; `site/pages/template.tsx` points it at a sibling preview
  - `site/guides/`, `site/pages/`, `site/lib/` — the written guides, the page layouts and
    the site's own parts (router, settings, code block)
  - `site/i18n/` — the site reads in English and Spanish, with no library, and the address
    names the language: `/es/…` is Spanish, an address with no prefix is English.
    `messages.tsx` holds the interface's words, one object per language of the same type;
    `es.ts` maps each sentence the lists print (page titles and summaries, example titles)
    to its Spanish; `api.es.ts` maps each description of the API reference — the JSDoc of
    the package and of Base UI, which stays English because it ships in the `.d.ts` — to
    its Spanish, and is downloaded only when the site is read in Spanish; a guide's prose
    sits in the guide itself as `{ en, es }`. What is code stays English: component and
    prop names, types, default values, the examples and the templates, each marked
    `lang="en"` where it is drawn
  - `site/keyboard.ts` — the "Keyboard" table of a component's page: only keys that
    component's stories press
  - `site/build/` — `api.ts` reads the reference tables from the package's types with the
    TypeScript 7 API (`@typescript/native/sync`, a child process it closes when done);
    `plugins.ts` holds the Vite plugins (build-time highlighting with Shiki, the API as
    `virtual:kit-api`, one HTML file per route)
- `.storybook/` — the test bench's configuration and story helpers (`arg-types.ts`,
  `theme-matrix.tsx`, `template-story.ts`, `site-story.tsx`). Storybook is not published:
  it is where a story is watched and debugged
- `src/site/`, `src/templates/` — the stories that test the site's pages and the templates
- `scripts/` — build and publish guards, run from npm scripts

## Commands

- Test: `npm run test` (stories as interaction tests + axe, in real Chromium, Firefox and
  WebKit; `npx playwright install chromium firefox webkit` once) · One engine:
  `npx vitest run --project "storybook (chromium)" <file>` · Watch: `npm run test:watch`
- Lint: `npm run lint` · Typecheck: `npm run typecheck` · Format: `npm run format` / `npm run format:check`
- Build: `npm run build` · Docs site: `npm run site` / `npm run build-site` /
  `npm run preview-site` · Test bench: `npm run storybook`
- Publish gates: `npm run pack-check` (publint + attw against the real tarball) · `npm run check:tarball`

## TypeScript is installed twice

`tsc` is **7.1.2**, the Go compiler — it runs `typecheck` and `build:types`, and the docs
site reads its reference tables through that compiler's own API (`site/build/api.ts`).
The bare name `typescript` resolves to a **6.0.2** shim for one consumer only:
`typescript-eslint`, which declares `typescript: ">=4.8.4 <6.1.0"` in both its `latest`
(8.76.0) and its `canary` (read on 2026-12-18). `tsc6` is that compiler's binary, kept as
the escape hatch.

Three consequences worth knowing before they surprise you:

- **The editor needs `.vscode/settings.json`.** The shim ships no `lib.*.d.ts`, so an
  editor pointed at `node_modules/typescript/lib` reports `Cannot find name 'Promise'`
  everywhere. That file points it at the real library instead; accept the prompt once.
- **Two checkers coexist.** `lint` and the editor use TS 6, `typecheck` uses TS 7. They
  agree today — the emitted `.d.ts` files were byte-identical between the two when TS 7
  was adopted, and between 7.0.2 and 7.1.2 (147 files) — and `typecheck` is the authority
  if they ever stop agreeing.
- **TS 7 prints a union in its own order, not the written one.** The reference shows
  `"lg" | "md" | "sm"` for a `size`, as an editor on TS 7 does. A description merged from
  two declarations (`Calendar`'s `value`) can change the order of its sentences with the
  compiler, and its entry in `site/i18n/api.es.ts` with it.

Do not "simplify" this to a single `typescript` dependency until a stable
`typescript-eslint` accepts TypeScript 7: forcing the peer would lint with a compiler the
linter does not support.

## Rules

- The stories ARE the tests. There is no `*.test.tsx` in this repo and there should not be.
  That includes the docs site: its pages are tested as stories under `src/site/`.
- A component's page on the site is not written: its reference comes from the types and
  the JSDoc, its examples from `site/examples/<component>/`. A new example is a new file
  plus a line in `manifest.ts`; `Site/Consistency` fails on either without the other,
  on a listed sentence with no Spanish in `site/i18n/es.ts`, on a description of the
  reference with no Spanish in `site/i18n/api.es.ts` (or whose code spans are not the
  ones of its English — editing a JSDoc comment, or taking a Base UI release that
  rewords one, means editing its entry), and on a key in `site/keyboard.ts` that no
  story of the component presses.
- Any change under `src/**` ships a changeset (`npm run changeset`). Publishing is CI-only
  through npm trusted publishing (OIDC) — never run `npm publish` locally.
- Relative imports carry an explicit `.js` extension; `nodenext` is what keeps the
  `tsup --no-bundle` output valid ESM instead of bundler-only output.
- Colors come from the semantic tokens (`bg-surface`, `text-fg-muted`, …), never from a raw
  Tailwind palette color.
- A colour token is declared once in `tokens.css`, as `light-dark(light, dark)`. The scheme
  is the platform's `color-scheme`: `.dark` and `.light` set it, and a host that declares
  `color-scheme: light dark` follows the system with no script. Never a `.dark { --ui-… }`
  block, and never the `dark:` variant in a component. The floor that sets is Chrome 123,
  Firefox 120 and Safari 17.5.
- Scales come from `--ui-*` custom properties, never from a Tailwind default key:
  `rounded-(--ui-radius-md)`, `shadow-(--ui-shadow-sm)`,
  `text-(length:--ui-text-sm)/(--ui-text-sm--line-height)`, `ease-(--ui-ease-out)`,
  `h-(--ui-control-height-md)`. `tokens.css` goes through the host's Tailwind build, so a
  `--radius-md` declared there would restyle every `rounded-md` the host wrote itself.
- A look is a `--ui-*` property too, never a literal in a component: border and
  focus-ring widths, the two font weights, disabled opacity, a control's padding, gap and
  shadow, glyph and indicator sizes, the padding of surfaces, list items, cells and badges
  (`border-(length:--ui-border-width)`, `font-(--ui-font-weight-medium)`,
  `px-(--ui-control-padding-md)`), and an effect: the `backdrop-filter` of what floats, of
  the veil and of the bar (`backdrop-filter-(--ui-overlay-backdrop)`). Every default is what the kit always drew — for an effect, nothing but the bar's blur. `Guides/Look`
  refuses the literal and `Guides/Host` measures that each property reaches its component.
- Never impose a font family and never add an icon dependency: the kit inherits the host
  application's typography and draws its few glyphs inline. `Code` is the one component
  that asks for a family, and it asks the host: `--ui-font-mono` defaults to the
  `--font-mono` of the host's Tailwind and to the platform's monospace without it. No
  component names a typeface, and nothing is downloaded.
- A focus outline width always comes with `outline-solid` under the same variant
  (`focus-visible:outline-2 focus-visible:outline-solid`). `outline-none` sets
  `--tw-outline-style: none`, and a width on its own draws with that style: nothing. The
  `Guides/Focus` stories refuse a source that forgets it.

## Architecture

- `src/index.ts` is the only entry point; `src/lib/` is internal except for what the
  barrel re-exports.
- **Atoms never import another component** — only `src/lib/`. That is 60 of the 66
  components and the invariant still holds for all of them.
- **A composite may compose atoms**, and must keep its behaviour in a `src/lib/` hook with
  no JSX, exported on its own so a consumer can rebuild the markup and keep the logic.
  There are exactly six: `DataTable`, `Pagination`, `ConfirmProvider`, `AppShell`,
  `CommandMenu` and `DatePicker` — `AppShell` and `CommandMenu` are the `Organisms/`
  that compose (see decision 0002 in the harness), and `DatePicker` puts a `Calendar`
  in a `Popover` behind a `Button` (decision 0008). Adding one is a deliberate decision,
  not the default: reach for it only when the behaviour is worth more than the coupling.
  `PageHeader` and `EmptyState` sit under `Organisms/` too, but import nothing: the
  Storybook category is a separate axis.
- **A wrapper that can be composed through `render` must not impose color.** Base UI
  merges both class strings and `tailwind-merge` never sees the composed component's, so
  the wrapper wins and silently overrides it — this produced a real contrast failure in
  `Toolbar`. `DialogTrigger` is the pattern to copy: behaviour only, no styling.
- Nothing runs on import: `bundle: false`, `sideEffects` limited to CSS, no module-level state.
- Tests sit with the unit of change: each component's own `.stories.tsx`, plus seven
  cross-cutting guides in `src/docs/` that measure what no single component can:
  `Guides/Tokens` (every colour pair's WCAG ratio), `Guides/Sizing` (control heights agree,
  and follow a restated scale), `Guides/Direction` (the layout mirrors under `dir="rtl"`),
  `Guides/Host` (importing the kit leaves the host's own Tailwind utilities alone, and
  every look property a host restates reaches its component), `Guides/Focus` (every focus
  ring is drawn), `Guides/States` (a styled `data-*` state sits on the element that
  carries it, and every form control shows `invalid`) and `Guides/Look` (no component
  writes a look as a literal).
- Pre-1.0: the public API is not stable until `1.0.0`. Breaking changes are majors, and
  anything removed is deprecated first.

## Theme coverage

All 66 components render the 3 brands × 2 schemes matrix, so a contrast regression in
`green` or `dark` fails CI for every one of them. The grid, the cell lookup and the two
assertions every matrix repeats live in `.storybook/theme-matrix.tsx`; a new component
composes `ThemeMatrixGrid` and asserts what is brand- or scheme-dependent about itself
(see the `new-component` skill).

axe runs pinned to `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa` and
`best-practice`, with `target-size` (SC 2.5.8) enabled by hand — it is the only WCAG 2.2
rule axe-core 4.14 ships and it is off by default, so selecting the tag alone checks
nothing.

`Guides/Tokens` in `src/docs/tokens.stories.tsx` measures every documented
foreground/background pair in all six combinations by painting it to a one-pixel canvas
and computing the WCAG ratio. It is what makes a token edit safe: `tokens.css` used to
say "recompute before changing any colour" and nothing enforced it.

The matrix earns its keep: it has caught five real problems — a label inheriting the
host's text color inside `.dark`, a toolbar item overriding a composed button's
foreground at 3.26:1, `Tabs` styling a `data-selected` attribute Base UI never sets
(leaving the selected tab with no visible state at all), a duplicated `role="region"`
landmark under more than one `ToastProvider`, and the portal limitation below.

Control boundaries meet SC 1.4.11: `--ui-border-strong` measures between 3.08:1 and
3.52:1 against both `--ui-surface` and `--ui-canvas` in all six combinations, and the
story asserts it. `--ui-border` stays a soft hairline for what only groups or separates,
which 1.4.11 does not reach.

Portalled components resolve the theme of `<html>`, not of the `[data-theme]` / `.dark` /
`.light` subtree their trigger sits in, because they render into `<body>`. Scoped theming works
in place; popups follow the document. Their matrices therefore audit the trigger in all
six combinations and leave the popup to the document theme. See the tokens rule and
`PortalledDialogFollowsTheDocumentTheme` in `confirm.stories.tsx`.

## Engineering standards

- Every feature ships with its tests. Run `npm run lint` + `npm run typecheck` +
  `npm run test` before declaring work done; report real results.
- Handle errors explicitly at boundaries; never swallow exceptions or ignored error returns.
- No speculative abstractions: introduce a pattern only for a problem this repo has, and say
  which and why.
- Ambiguous request → ask targeted questions first. Requested approach wrong or beatable →
  say why and let the requester choose before proceeding.

<!-- dev-harness:agreement:start -->
<!-- Written by `harness repo adopt` from dev-harness/standards/agreement.md. Edit it there, then adopt again. -->

## Working agreement

- **Language**: talk to the person in Spanish; code, identifiers, comments, commit messages and
  config files are in English.
- **Authorship**: commits, pull requests and issues carry only the person's identity — no
  co-author trailer, no "generated with" footer, no AI attribution anywhere.
- **Publishing**: commit, push, open or merge a pull request only when the person orders it; then
  on a branch, with Conventional Commits (`feat|fix|refactor|test|chore(scope): message`).
- **No cost**: nothing that costs money — a paid API key, credits, a plan, paid CI minutes —
  unless the person said so first.
- **Verify before you say**: run this repository's own checks and report what they really
  printed; name what stayed unverified.
- **Look it up, or ask**: for a third-party API read its official documentation instead of
  trusting memory; when a request can be read two ways, ask.

<!-- dev-harness:agreement:end -->
