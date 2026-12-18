---
name: new-component
description: Scaffold a new component under src/components/ following the button (own DOM) or dialog (Base UI wrapper) exemplar. Use when adding a component to the kit.
argument-hint: "<component-name>"
---

# New component

## 1. Settle the public API first

Everything below derives from it, so decide before writing anything:

- The parts: one element, or a compound (`X`, `XTrigger`, `XContent`, …)?
- The variants, if any, and their default.
- Can it sit in a row beside a `Button`? Then it takes `size: sm | md | lg` (32/36/44px)
  and `Guides/Sizing` gets a column for it. If its geometry is derived from its own box —
  a thumb that travels, a stepper that has to stay square — say so in a comment and leave
  `size` off rather than fake it.
- The accessibility contract the consumer must honor (e.g. `Dialog` needs a `DialogTitle`
  because that becomes its accessible name). It goes in the JSDoc.

## 2. Pick the shape — this decides everything mechanical

|                | Base UI wrapper                    | Own DOM element                        |
| -------------- | ---------------------------------- | -------------------------------------- |
| Exemplar       | `src/components/dialog/dialog.tsx` | `src/components/button/button.tsx`     |
| `"use client"` | **required**                       | **must not** be added                  |
| Props          | `ComponentProps<typeof Base.X>`    | own interface + `ref?: Ref<T>`         |
| Classes        | `cn()`                             | `tv()` if it has variants, else `cn()` |

The rule is mechanical: `"use client"` if and only if the file imports `@base-ui/react`
**or holds state**. Base UI wrappers inherit `ref` through `ComponentProps` — never
redeclare it there.

Composing other components is a third shape — a composite, like `DataTable` or
`AppShell`. It needs a headless hook in `src/lib/` exported alongside it, and its name
added to `COMPOSITES` in the `verify` skill. Do not reach for it by default; see
the composite rule in `.claude/rules/components.md`.

## 3. Create the directory

`src/components/<name>/` with exactly three files, mirroring the exemplar:

- `<name>.tsx` — the component. Every rendered element gets `data-slot="<name>-<part>"`
  (the root is just `<name>`). Every export carries JSDoc with an `@example`.
- `<name>.stories.tsx` — see step 4.
- `index.ts` — one line re-exporting the component, its variants object if any, and its
  prop types.

Relative imports carry the `.js` extension.

## 4. Write the stories — they are the tests

The stories are tests, not documentation: Storybook is the bench they run on and is not
published. What a reader sees is the component's page on the docs site (step 5).

Copy the structure from `src/components/button/button.stories.tsx`:

- `title: "Atoms/<Name>"`, `"Molecules/<Name>"` or `"Organisms/<Name>"`;
  `satisfies Meta<typeof X>`.
- Give variant props and `className` a control with `variantArgType` /
  `classNameArgType` from `.storybook/arg-types.js`, so the Controls panel of the test
  bench can drive them. What a reader sees is the JSDoc: a prop that comes from
  `VariantProps<…>` is restated on the props interface with its comment
  (`size?: VariantProps<typeof xVariants>["size"]`), as `button.tsx` does.
- A `play` function per behaviour worth guaranteeing.
- **A `ThemeMatrix` story**, built on `ThemeMatrixGrid` from `.storybook/theme-matrix.js`
  so all 65 components audit the same six combinations. Do not hand-roll the grid. Assert
  what is genuinely brand- or scheme-dependent about _your_ component with `readPerBrand`
  — `--ui-surface` is white in all three light palettes, so a test that samples it in
  light can never fail. `button.stories.tsx` is the exemplar for an in-place component,
  `confirm.stories.tsx` for a portalled one (its popup follows `<html>`, so the matrix
  audits the trigger).

## 5. Give it a page on the docs site

The page writes itself from the types and the JSDoc; the examples are yours.

- One file per example in `site/examples/<name>/<example>.tsx`, importing from
  `@galarap/ui` as an application would and exporting exactly one component. It is the
  code a reader copies, so it carries no test scaffolding and no story helper.
- List each in `site/examples/manifest.ts`, in the order to show them, with a `default`
  first. An example that brings a `<main>`, the page's `h1` or its own provider takes
  `frame: <height>`: the page it is shown on already has one of each.
- Add `export const <Name> = page("<name>");` to `src/site/components.stories.tsx`: that
  story opens the page, runs every example and audits it.

- The site reads in English and Spanish. The component's first JSDoc sentence and each
  example's title and description get their Spanish in `site/i18n/es.ts`, keyed by the
  English sentence.
- The reference reads in Spanish too. Every description the page prints — the JSDoc of
  the component, of each part, of each prop it declares or passes through from Base UI,
  and of each exported hook or function — gets its Spanish in `site/i18n/api.es.ts`,
  keyed by the English text on one line. Translate the prose and leave what is between
  backticks, and every link target, exactly as written: `EveryDescriptionIsTranslated`
  in `Site/Consistency` lists each description still missing, each entry nothing uses
  and each one whose code differs. Run it first and translate what it lists.
- If its stories press keys, list them in `site/keyboard.ts`, in both languages. Only
  keys a story of the component presses: the page shows them as tested.

`Site/Consistency` fails until all of these are done: an example with no manifest line,
a sentence with no translation, a documented key no story presses.

## 6. Register it (magnet file)

Add the export block to `src/index.ts`, alphabetically, listing the component, its variants
object and its prop types.

## 7. Changeset

`src/**` changed, so write a `.changeset/<slug>.md` by hand — `minor` for a new component.
Follow the prose style of the existing ones: what changed and why it matters to a consumer,
not a commit log.

## 8. Verify

```bash
npm run lint && npm run typecheck && npm run test && npm run format:check
```

Report the real results.
