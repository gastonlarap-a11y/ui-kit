---
paths:
  - "src/**/*.stories.tsx"
  - ".storybook/**/*.{ts,tsx}"
---

# Stories = tests

There is no separate test suite. `npm run test` runs these files in a real Chromium, a
real Firefox and a real WebKit through `@storybook/addon-vitest`, and
`a11y: { test: "error" }` turns every axe violation into a failing test. A story is an
interaction test and an accessibility audit, three times over.

It is not documentation. Storybook is the bench the tests run on and is not published;
what a reader sees is the site in `site/`, whose examples are files of their own
(`site/examples/<component>/`). A story does not need to read well as a snippet, and an
example does not live in a story.

- **`title` is `Atoms/<Name>`, `Molecules/<Name>` or `Organisms/<Name>`** for a component;
  the docs site reads a component's name and category from it. `Organisms/` is for a
  ready-made section of a page — a shell, a command menu, a page header.
  `Templates/<Name>` tests a whole page in `site/templates/`, `Site/<Name>` the docs site
  itself, and `Guides/<Name>` what no single component can measure. `storySorts` in
  `.storybook/main.ts` lists all six.
- **Keep `parameters` a literal.** Storybook merges a JSDoc above `meta` into it, and it can
  only merge into an object it can see: with `parameters: helper()` it writes a second
  `parameters` key that silently replaces yours. Every template lost its
  `layout: "fullscreen"` that way.
- **Tests run at 1200 × 900**, which `@storybook/addon-vitest` sets before every story.
  A story that needs a phone says so with `globals: { viewport: { value: "mobile1" } }`
  (320 px) or `"mobile2"` (414 px).
- **`satisfies Meta<typeof X>`**, never a bare annotation — it is what keeps `StoryObj`
  arg-typed. **CSF 3, not CSF Factories** — see the note at the end for why, and do not
  reopen it without new evidence.
- **`variantArgType` / `classNameArgType`** from `.storybook/arg-types.js` give the Controls
  panel a select for a variant and a text box for `className`. They describe nothing to a
  reader any more: the reference on the docs site is read from the types.
- **Write a `play` function** asserting the behaviour that matters. Skip it only for purely
  presentational components (today: badge, card).
- **No spies in the shared `meta.args`.** A story that asserts on a handler declares its own
  `fn()`, so one story's calls never count in another's.
- **Assert on class tokens, not substrings.** `hover:bg-accent-hover` contains `bg-accent`,
  so a substring check passes for the wrong reason.
- **Every component ships a `ThemeMatrix` story**, built on `ThemeMatrixGrid` from
  `.storybook/theme-matrix.js` — never a hand-rolled grid, so all 66 audit the same six
  combinations. The helper gives you `cell-<scheme>-<brand>` and `row-<scheme>` test ids,
  `readPerBrand` to sample one computed colour across the three palettes, and
  `expectSchemesDiffer` / `expectBrandsDiffer`. Address a cell by name rather than counting
  positions in a flat `getAllByRole` result.
- **Assert what is actually brand- or scheme-dependent about the component.** `--ui-surface`
  is pure white in all three light palettes, so a card's background only varies in dark;
  its border varies in both. Picking the wrong one writes a test that cannot fail.
- **A portalled component's matrix audits its trigger, not its popup.** The popup renders
  into `<body>` and follows the theme of `<html>`, so six open popups would audit the
  document theme six times. `confirm.stories.tsx` is the exemplar.
- **Six copies of a landmark need six names.** An open `Accordion.Panel` is a
  `role="region"`, so its trigger text has to be unique across the whole matrix or axe
  reports `landmark-unique`. Components with a single fixed-name viewport (`ToastProvider`)
  are mounted once around the whole grid instead.
- **A page of the docs site is tested as a story** (`src/site/`): `SitePage` from
  `.storybook/site-story.js` renders the real app at an address over a router with no URL,
  and `pageIsReady` waits for its examples before axe runs. A page shows several examples
  at once, so two that each bring a landmark need two names, and one that brings a
  `<main>` or a `ToastProvider` runs in a frame (`frame` in `site/examples/manifest.ts`).
- **A story ends at rest.** axe audits whatever is on the page when `play` returns. A
  popup that was just closed is still animating out, and for that moment it is not what
  a reader meets: its focus guards are in the document and its list belongs to no
  combobox. Wait for it to leave (`await waitFor(() => expect(popup).not.toBeInTheDocument())`)
  before the story finishes. In WebKit the exit takes long enough to fail every time; in
  Chromium it failed one run in eight.
- **A wait has five seconds and a story thirty**, set once: `asyncUtilTimeout` in
  `.storybook/preview.tsx` and `testTimeout` in `vitest.config.ts`. A CI runner has 4
  cores and runs the suite eight times slower than a workstation: there a popup was still
  leaving a second after Escape, and a page of the site took 15.5 s. Do not pass a
  `timeout` to one `waitFor` to get a story through; if the shared budget is short, that
  is what to measure and change.
- **`toBeVisible()` waits when what it looks at has just opened.** A dialog fades in, so
  an element inside it can be found before it can be seen:
  `await waitFor(() => expect(item).toBeVisible())`, not `expect(await findBy…).toBeVisible()`.
- **An engine's own behaviour is scoped where it is configured, with the reason.** Base UI
  gives its focus guards `role="button"` in WebKit only, for VoiceOver; `aria-command-name`
  skips those guards in `.storybook/preview.tsx` and checks everything else it did. A
  story does not branch on the engine.
- **Load lazily with `React.lazy`, not `use(promise)`, in anything a story clicks through
  to.** In the test environment a `use` that suspends after a click never resumes — the
  page stays on its fallback — while the same code works in a browser. `site/lib/modules.tsx`
  keeps one lazy component per file for that reason.

## CSF Factories stays out — measured, 2026-08-18

`npx storybook automigrate csf-factories` was run over all 45 files on Storybook 10.5.8 and
the result thrown away. What it produced:

- **45 broken imports.** The codemod writes `from "../../../.storybook/preview"` with no
  extension. `nodenext` rejects that (TS2835), and the extension rule is not a preference
  here — it is what keeps the `tsup --no-bundle` output valid ESM.
- **71 × TS2883**, and this one is structural. `export const X = meta.story({…})` infers
  the exported type instead of annotating it, so TS has to be able to _write that type
  down_ — and it transitively names Base UI internals like `PopoverHandle` from
  `@base-ui/react/popover/index.parts.mjs`, which no public path re-exports. "Not
  portable." Fixing it means either a `preview.type<…>()` on every file, which is more
  ceremony than the `satisfies` it replaced, or moving `declaration` out of the root
  tsconfig — changing how the whole repo is type-checked to accommodate a story format.
- **12 of 45 test files stopped importing**, taking 83 of 235 tests with them.
  `@storybook/addon-vitest` — the thing that runs the suite — was never added to
  `definePreview`, which is storybookjs/storybook#32626.

Against that: the format is still labelled a preview feature whose "API may change in
future releases", while CSF 3 is explicitly supported "for the foreseeable future" and is
not deprecated.

**Revisit when the docs stop calling it a preview feature.** Then re-run the migration and
check the three items above; the first is a `sed`, the second is the one that decides it.
