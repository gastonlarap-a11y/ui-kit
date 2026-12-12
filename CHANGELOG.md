# @galarap/ui

## 0.10.0

### Minor Changes

- ad22998: Focus rings are visible again, toasts can be built from parts, and a tooltip can sit above a product's own layers.

  - **Every focus ring was invisible.** `outline-none` sets Tailwind 4's `--tw-outline-style` to `none`, and `focus-visible:outline-2` draws with that style, so no control showed keyboard focus. Every focus width now comes with `outline-solid` under the same variant. The new `Guides/Focus` stories refuse a source that pairs them otherwise and tab through real controls reading the outline the browser draws.
  - **Toast:** `createToastManager` raises toasts from outside React — hand the manager to `ToastProvider` as `toastManager`. Unlike Base UI's own, it keeps what is raised before any provider listens (start-up errors) and shows it once one mounts. `ToastProvider viewport={false}` leaves the stack to the caller, who renders `ToastViewport` (with `portalProps`) and builds each toast from `ToastRoot`, `ToastContent`, `ToastTitle`, `ToastDescription`, `ToastAction` and `ToastClose`. Each part merges its `className` with the kit's, and the provider's own stack is now drawn with the same parts.
  - **Tooltip:** `TooltipContent` takes `positionerProps`, whose `className` is merged with the kit's `z-50`.

## 0.9.0

### Minor Changes

- b33c858: Two more parts become reachable from outside:

  - `DropdownMenuContent` takes `positionerProps`, as `ContextMenuContent` does since 0.8.0. Its `anchor`, with `open` controlled on `DropdownMenu` and no trigger, opens the menu at a point; with `modal={false}` on `DropdownMenu` that is a context menu that leaves the page scrollable and clickable, which the kit's `ContextMenu` — modal by Base UI's design — cannot be. `side`, `align`, the offsets and `collisionAvoidance` pass through; `className` is merged with the kit's `z-50`.
  - `DialogContent` takes `portalProps`. Its `container` renders the dialog into an element other than `<body>`, so a dialog declared in a part of the document stays there and stacks among its neighbours.

## 0.8.0

### Minor Changes

- 79a47cb: Two full-screen and floating parts become reachable from outside:

  - `DialogContent` takes `backdropProps` and `viewportProps`, passed to the backdrop behind the dialog and to the viewport that places it. Their `className` is merged with the kit's, so `viewportProps={{ className: "place-items-start pt-24" }}` holds a dialog near the top instead of centring it, and a `data-*` attribute that must cover the whole window — a file drop target — can sit on the viewport.
  - `ContextMenuContent` takes `positionerProps`. Its `anchor`, with `open` controlled on `ContextMenu`, opens the menu at a point instead of at the pointer — for the "…" button or keyboard shortcut that keeps a context menu's actions reachable without a right click. Its `className` is merged with the kit's `z-50`.

## 0.7.0

### Minor Changes

- 33c1c3f: `SelectContent` takes `alignItemWithTrigger`, `side`, `align` and `sideOffset`, passed to the positioner. By default the list still opens over the trigger with the selected item on the trigger's text; `alignItemWithTrigger={false}` opens it beside the trigger as a dropdown, on `side` (default `"bottom"`, flipping when there is no room). `sideOffset` keeps its 4px default.

## 0.6.0

### Minor Changes

- c79861e: Three more Base UI primitives, wrapped:

  - `Menubar` and `MenubarTrigger` — a row of menus, as in a desktop application. Each menu is an ordinary `DropdownMenu` whose trigger is a `MenubarTrigger`; the arrow keys move between them.
  - `NavigationMenu` with `NavigationMenuList`, `Item`, `Trigger`, `Content` and `Link` — a site's top navigation with panels of links. The portal, positioner, popup and viewport are bundled, and `NavigationMenuLink`'s `active` sets `aria-current="page"`.
  - `PreviewCard` with `PreviewCardTrigger` and `PreviewCardContent` — a preview of where a link leads, on hover. It is a visual extra for pointer users only, so the link must stand on its own.

- c79861e: Three small atoms:

  - `Breadcrumb` with `BreadcrumbList`, `Item`, `Link`, `Page`, `Separator` and `Ellipsis` — a named `<nav>` around an ordered list. `BreadcrumbPage` carries `aria-current="page"`, the separator is hidden from assistive tech and mirrors in right-to-left documents, and `BreadcrumbLink` takes `render` for your router's link.
  - `Kbd` and `KbdGroup` — keys and shortcuts, in the host's typeface rather than the browser's monospace.
  - `Spinner` — an indeterminate `role="status"` with a `label` (default `"Loading"`), three sizes and the colour of the text around it. Under reduced motion it slows down rather than stopping.

- c79861e: `Button` gains `success` and `warning` variants, for an action whose outcome has a colour of its own — approve a deploy, proceed despite a warning. Both read the existing `success`/`warning` tokens, whose ink-on-fill ratios `Guides/Tokens` already measures in all six theme combinations.
- c79861e: `CardTitle` takes a `level` prop (1–6, default 3), so a card that is a section of the page can title it with an `h2`, and a card that is the whole page — a sign-in form — with its `h1`. The default keeps today's `h3`, and the size does not change with the level.
- c79861e: New `ContextMenu`: a menu that opens at the pointer on right click or long press, wrapping Base UI's `ContextMenu`. Its items, groups, checkbox items and separators look and behave like `DropdownMenu`'s. A context menu is a shortcut, never the only way in — keep every action reachable from a visible control too.
- c79861e: `Dialog` grows three pieces:

  - `DialogContent` takes a `size` — `sm`, `md`, `lg`, `xl` — read from the new `--ui-dialog-width-*` tokens (24, 28, 32 and 42rem). `md` is the default and is the 28rem the dialog always had, so nothing changes unless you pass it. `dialogContentVariants` is exported alongside.
  - `DialogHeader` groups the title and description.
  - `DialogCloseButton` is the corner X: a real `Dialog.Close` with an accessible name (`label`, default `"Close"`) that sits on the trailing edge and hands focus back to the trigger. The header leaves room for it only when it is there.

- c79861e: A new layer of ready-made organisms, each with the behaviour in a headless hook you can keep if you rebuild the markup:

  - `AppShell` — a sidebar of navigation beside a sticky header and the page. On desktop the sidebar collapses to a rail of icons whose labels become tooltips; below `md` it opens as a drawer. ⌘B / Ctrl+B toggles it, except while typing in a field. Controlled or uncontrolled; persisting the state is left to the application. The behaviour is `useAppShell`.
  - `CommandMenu` — a ⌘K / Ctrl+K palette: a `Dialog` around Base UI's `Autocomplete` rendered inline. Filters by label and keyword, ignoring case and accents; the first match is highlighted, Enter runs it and the menu closes. The behaviour is `useCommandMenu`, and the filter is `filterCommandGroups`.
  - `PageHeader` — breadcrumb, `h1`, description and actions; the actions drop below the title when the header itself runs out of width.
  - `EmptyState` — icon, heading at the level you choose, description and actions, for a list or page with nothing in it yet.

  New tokens: `--ui-text-2xl` (with its line height and letter spacing) for a page title, and `--ui-sidebar-width` / `--ui-sidebar-width-collapsed`.

- c79861e: `Pagination` takes a `compact` prop for containers too narrow for the page numbers — a card, a sidebar, a phone with `showEdges`. It replaces the numbers with a "Page 2 of 10" status between the arrows, which keep working exactly as before. It is a prop rather than a breakpoint because what runs out is the container's width, which a viewport query cannot see.
- c79861e: `Table` takes `containerProps` for the scroll box around the table. A wide table with nothing focusable in its cells can now be one named tab stop — `containerProps={{ tabIndex: 0, role: "region", "aria-label": "…" }}` — since not every browser focuses scroll boxes on its own, and Safari does not. The box also draws the kit's focus ring when it has keyboard focus.
- c79861e: `TooltipContent` takes `side`, `align` and `sideOffset`, passed to the positioner. `side` defaults to `"top"` as before; `"inline-end"` suits a rail of icons, where a tooltip above would cover the item before it.

### Patch Changes

- c79861e: `Combobox` is now generic over its item value, like Base UI's own root. `ComboboxProps` used to be `ComponentProps<typeof Root>`, which collapsed the generics to `unknown`, so `value` and `onValueChange` were typed `unknown` for consumers.
- c79861e: `Table`'s scroll container is now `position: relative`. A visually hidden header — `sr-only` is `position: absolute` — used to escape the container's clip and widen the whole page on a phone; `DataTable`'s actions column was enough to push a 320px page out to 463px.

## 0.5.2

### Patch Changes

- 939d5b9: `AvatarGroup` no longer pushes its first avatar 8px outside the group under `dir="rtl"`. Tailwind v4 compiles `space-x-*` to logical margins, so the overlap already mirrored on its own and the extra `rtl:space-x-reverse` moved the negative margin to the wrong edge.

## 0.5.1

### Patch Changes

- f11fae9: Documentation and package metadata only — no code changes. The npm page now leads with
  what the kit is for: badges, a preview of the components in light and dark themes, and a
  short "why this kit". `homepage` points at the component docs site rather than the GitHub
  README, `author` links to the maintainer's GitHub profile, and the description and
  keywords describe what the kit actually guarantees.

## 0.5.0

### Minor Changes

- 382b8f8: `Button` gains glyph-only sizes and a quiet destructive variant.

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

- 382b8f8: Control heights and the focus-ring offset are now custom properties a host can restate.

  `--ui-control-height-sm|md|lg` (32/36/44px, unchanged) are the three steps of the `size`
  prop. `Button`, `Input`, `SelectTrigger`, `Toggle`, `NumberField`, the typeahead input
  group of `Combobox` and `Autocomplete`, and `Toolbar`'s fixed-`sm` items all read them, so
  an application with a denser design writes

  ```css
  :root {
    --ui-control-height-sm: 24px;
    --ui-control-height-md: 28px;
    --ui-control-height-lg: 36px;
  }
  ```

  once, and every control moves together and keeps lining up with the others.
  `RestatedScaleMovesEveryControl` in `Guides/Sizing` measures exactly that, and fails if a
  control goes back to a hard-coded height.

  `--ui-focus-ring-offset` (2px, unchanged) is the gap between a focused control and its
  2px outline, for hosts whose focus ring sits flush against the control. The inset outlines
  of the input group's own buttons stay at 1px.

  Nothing renders differently with the defaults.

- 382b8f8: Importing `@galarap/ui/tokens.css` no longer restyles the application around the kit.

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

### Patch Changes

- 382b8f8: Raise the floor of the three runtime dependencies: `@base-ui/react` to `^1.9.0`,
  `tailwind-merge` to `^3.7.3` and `tailwind-variants` to `^4.1.0`.

  Nothing a consumer writes changes. `tailwind-variants` 4 compiles its class merging in
  and no longer lists `tailwind-merge` or `tailwindcss` as peers; `cn()` still uses
  `tailwind-merge` directly, which is why it stays a dependency. The emitted JavaScript is
  byte-identical. The emitted declarations of the seven `*Variants` exports
  (`alertVariants`, `badgeVariants`, `buttonVariants`, …) now type each variant's class
  string as `string` instead of its literal value, which no consumer could have relied on
  without depending on the exact classes.

## 0.4.0

### Minor Changes

- 903824c: Give the kit a colour and motion system: four new tokens, and the accessibility fix that
  motivated them.

  **`border-strong` — the edge of a control.** Every input, textarea, checkbox, radio, switch
  track, select trigger, OTP box, number-field perimeter, typeahead input group and `outline`
  button drew its boundary with `--ui-border`, which measures **1.29:1** against
  `--ui-surface` in light and 1.38:1 in dark. WCAG 2.2 SC 1.4.11 asks 3:1 of anything that
  identifies a component, and here the border is the only thing that does the identifying:
  `--ui-surface` and `--ui-canvas` are 1.04:1 apart, so the fill of an input does not
  distinguish it from the page behind it. Those controls now use `--ui-border-strong`, which
  measures **3.08:1 to 3.52:1** against both backgrounds across all six brand/scheme
  combinations. The tightest pair is `dark`/`purple` on surface at 3.14:1.

  `--ui-border` is unchanged and stays where it belongs — separators, table rules, the card
  outline, popup edges, container borders. Darkening one token instead of adding a second
  would have hit `Separator`, which paints nothing else, and turned `NumberField` into a
  visible three-cell grid.

  **`surface-overlay` — a third elevation tier.** Dialogs, drawers, popovers, menus, select
  lists, toasts and the typeahead popups all reused `--ui-surface`, the same token as `Card`.
  In dark mode that made a popup exactly the colour of the card behind it, with a shadow that
  reads as almost nothing against a dark background. Portalled surfaces now sit one step
  lighter. In light mode both are white, as before, and the shadow does the separating.

  **`scrim` — the veil behind a modal.** `Dialog`, `AlertDialog` and `Drawer` hardcoded
  `bg-black/50`, the only raw colour left anywhere in the kit. It is now a token, tinted in
  light mode so the page dims into the palette, and denser in dark where a half-opaque veil
  barely registered.

  **`duration-fast|base|slow` — and `prefers-reduced-motion`.** The 150/200/300ms timings were
  spread by hand across forty files with no way to override them, so the kit ignored SC 2.3.3
  entirely. They are tokens now, consumed as `duration-(--ui-duration-base)`, and one media
  query collapses all three to `1ms` — one millisecond rather than zero, because Base UI
  unmounts a popup when its transition ends and a zero duration can skip that event. The full
  test suite passes under `prefers-reduced-motion: reduce`, dialogs and menus included.
  `ease-out` now applies to overlay transitions too, which previously used the browser
  default; that is the one motion change you will notice. `Skeleton` stops pulsing under
  reduced motion — `Button`'s spinner does not, because its movement is the state it reports.

  Every ratio above is measured in a real browser by `Guides/Tokens`, which paints each pair
  to a one-pixel canvas rather than trusting arithmetic — several accents sit outside the sRGB
  gamut, so a calculated ratio and a painted one can disagree.

- 903824c: Fix `Input`: a width on a clearable field put the clear button somewhere else.

  `<Input className="w-56" onClear={…} />` narrowed the field to 224px while the wrapper the
  button was positioned against stayed full width, so the button ended up at the edge of the
  page. Every class involved was correct on its own; the bug was which element each one
  landed on.

  `Input` now renders a group around its field the way `Combobox` and `Autocomplete` already
  do, and the group is what carries the border, height, background and the consumer's
  `className`. The field inside is transparent and fills it, and the clear button is a flex
  sibling rather than an absolutely positioned box — so it sits at the field's trailing edge
  whatever the width, and follows the writing direction without a rule of its own.

  Two things to know if you style `Input` from outside:

  - **`className` reaches the group**, `[data-slot="input-wrapper"]`. That is where a width,
    a background or a radius now belongs. CSS aimed at `[data-slot="input"]` for the border
    needs to move; the field itself no longer draws one.
  - **`className` is a plain string.** It used to accept Base UI's state function because it
    reached the `<input>`; the group is a `<div>` with no input state to react to.

  `ClearButtonStaysWithTheField` asserts the geometry, since the failure was geometric and no
  class assertion would have caught it.

- 903824c: Make the kit line up, and work right-to-left.

  **A shared size scale.** `Button` was the only component with a `size`, so anything that
  had to match it did so by hand: `DataTable` wrote `className="h-8 w-20"` onto a
  `SelectTrigger` to align it with the `size="sm"` buttons beside it, and `ToolbarButton`
  measures `h-8` only because that happens to equal `Button` `sm`. `Input`, `Textarea`,
  `SelectTrigger` and `Toggle` now take `size: "sm" | "md" | "lg"` — 32, 36 and 44 CSS
  pixels, with `md` identical to what they rendered before. `Guides/Sizing` measures the real
  boxes on every test run, so the next drift fails instead of being noticed later.

  `Button` `sm` changes with it: its label goes from 12px to 14px, matching every other
  control at that size. The most visible place is `Pagination`, whose page numbers get
  bigger.

  `Switch`, `NumberField`, `Checkbox`, `Radio` and `OtpField` deliberately do not take a
  `size`. Their geometry is derived rather than declared — the switch thumb's travel is
  computed from its track width, the number field's stepper is square only because it
  matches its group's height — so a size step there means recomputing, not swapping.

  Note for TypeScript: `<input size>` is a native attribute meaning a width in characters, so
  `InputProps` omits it. Character width is a `className="w-*"` away and always was.

  **Right-to-left.** The components now use logical CSS — `ps`/`pe`, `inset-s`/`inset-e`,
  `border-s`/`border-e`, `text-start`/`text-end` — so they follow `dir` with no props of
  their own. Four things have no logical form in CSS and carry an explicit `rtl:` variant
  instead: the switch thumb's travel, the toast's entry slide, the pagination chevrons (which
  mean previous and next, so they mirror) and the avatar stack's overlap.

  This fixes a real bug: `DataTableColumn.align` has always been `"start" | "center" | "end"`,
  but it resolved to `text-right`/`text-left`, so a column declared `align: "end"` landed on
  the wrong side of a right-to-left table.

  `Drawer` gains `side="start"` and `side="end"`, which follow the reading direction.
  `side="left"` and `side="right"` keep meaning the physical edge of the screen — both are
  useful and they are not the same request.

  `Guides/Direction` renders the affected components in both directions and reads back what
  the browser computed, so a physical utility slipping back in fails there.

  **Smaller things.** Long menus scroll: `DropdownMenu` had no height cap, so a menu taller
  than the viewport had no way to reach its last item. Every popup that scrolls now draws a
  thin scrollbar in the kit's own neutrals instead of the platform's grey slab. `Checkbox`
  and `Radio` keep their 20px box but grow a 24px pointer target, the size WCAG 2.2 SC 2.5.8
  asks for — verified by clicking outside the visible box, since axe measures the element and
  not its pseudo-elements. `DataTable`'s live row count and page-size options use tabular
  figures, so the line stops twitching as you type in the search box.

  `Select` and `DropdownMenu` now share the popup and row classes that `Combobox` and
  `Autocomplete` already used; they had drifted into byte-for-byte copies of them. `Dialog`,
  `Drawer`, `Popover`, `Toast` and `Tooltip` keep their own — their differences are real.

### Patch Changes

- 903824c: Fix `Tabs`: the selected tab had no visible state.

  It was styled on `data-selected`, which Base UI does not set on `Tabs.Tab` — the attribute
  is `data-active`. Both utilities that expressed selection therefore never matched, so the
  active tab rendered with a transparent underline and the same `--ui-fg-muted` ink as every
  other tab. `aria-selected` was correct throughout, which is exactly why it survived: a
  screen reader announced the right thing while nothing on screen agreed with it, and the
  existing tests asserted the attribute rather than what it looked like.

  `SelectedTabIsVisiblyDistinct` now asserts the underline is actually painted and that the
  ink steps up from muted, so the two signals cannot silently disappear again.

  Nothing else in the kit was affected: `data-pressed` on `Toggle`, `data-highlighted` on
  menu and select items, and `data-panel-open` on the accordion trigger were all checked
  against Base UI's API reference and are correct.

## 0.3.0

### Minor Changes

- cac4b60: Add `AvatarGroup`, `ConfirmProvider` with `useConfirm`, and four props to components that
  already shipped: `Button loading`, `Input onClear`, `Alert onDismiss` and
  `Textarea autosize`.

  Everything here is additive. No existing prop changes shape, meaning or default.

  `Button loading` shows a spinner, sets `aria-busy` and makes the button inert so a second
  click cannot fire the action twice. The label stays visible: replacing it with a spinner
  loses what the button was going to do and resizes it under the pointer.

  `Alert onDismiss` reports the intent and nothing else — the Alert never removes itself.
  A component that unmounts itself makes "stay dismissed" impossible to implement, so the
  decision belongs to whoever rendered it.

  `Input onClear` is controlled-only by design: an uncontrolled input would need its own
  state to know whether it is empty, and two sources of truth for one value is how a form
  drifts out of sync with itself. The button is hidden rather than disabled when empty,
  because an inert control is one more thing to skip past.

  `Textarea autosize` uses CSS `field-sizing`, so there is no ref, no measuring and no
  layout thrash per keystroke. It is a 2026 baseline feature: where it is missing the field
  stays fixed-height and `rows` applies as usual.

  `ConfirmProvider` turns "are you sure?" into one `await`. Mount it once, call
  `useConfirm()` anywhere below, and get a promise that resolves to the answer. It builds on
  `AlertDialog`, so the question cannot be clicked away, and every exit settles the promise
  — Escape included, which resolves `false`. Asking a second question while one is open
  resolves the first as declined rather than stranding its promise forever.

  `useConfirmState` is exported on its own for building a different confirmation dialog on
  the same semantics, following the `useDataTable` precedent.

- cac4b60: Two contracts worth knowing before you use the new components, and one documented
  limitation.

  **`getRowId` receives an index that is absolute across the filtered set**, not the row's
  position within the page. That is what makes the common fallback
  `getRowId={(row, i) => i}` safe: a per-page index would give page 2 the same ids as page
  1, leaking selection between pages. `DataTableRow.index` and `cell(row, index)` follow
  the same rule, so a row label says which row it actually is.

  **`Input`'s `onClear` requires `value`**, enforced by the type. The component reads
  `value` to decide whether there is anything to clear, so an uncontrolled input would
  render a button that never appears. It is a compile error rather than a mystery.

  **Portalled components resolve the document's theme, not their subtree's.** `Dialog`,
  `AlertDialog`, `Drawer`, `Select`, `Combobox`, `Autocomplete`, `Popover`, `Tooltip`,
  `DropdownMenu` and `ConfirmProvider` render into `<body>`, so a `[data-theme]` or `.dark`
  wrapper around the trigger does not reach the popup. Scoped theming applies to in-place
  components; popups follow `<html>`. This is a limitation of portals, not a bug being
  fixed — it is documented here because nothing said so before.

  `Alert`, `Avatar`, `Input`, `Textarea` and `ConfirmProvider` also gain the three-brand,
  two-scheme matrix story, bringing contrast auditing to 23 of the 42 components.

- cac4b60: Add `DataTable`, `Pagination` and the `useDataTable` hook.

  Until now the kit shipped table primitives and nothing else: sorting, filtering, paging
  and the row `map` were the consumer's to write, in every project, every time. `DataTable`
  takes an array of column definitions instead, and handles ordering, a global search,
  pagination, rows-per-page and row selection on top of the same primitives — which stay
  public and unchanged.

  A column is a plain object, not a component. `accessor` reduces a row to the scalar the
  table sorts and searches by, so the ordering always agrees with what the reader sees;
  `cell` takes over the rendering when a value is not enough. Keeping columns as data is
  what lets you memoize them, generate them from configuration and get the types inferred.

  Every piece of state is controllable, and `manualSorting` / `manualFiltering` /
  `manualPagination` hand one stage back to you — that is how a server-paginated endpoint
  is wired, with the component reporting intent instead of computing it.

  `useDataTable` is exported on its own for the cases where the built-in layout is wrong:
  it returns everything `DataTable` renders from, so you keep the behaviour and write your
  own markup.

  `Pagination` is usable by itself for lists and grids. Its disabled controls carry
  `aria-disabled` rather than `disabled`, so a reader who tabs to "Next" and reaches the
  last page keeps their place in the tab order instead of having focus thrown back to the
  top of the document. Sorted columns are marked with `aria-sort` on the active header
  only, and the row count sits in a live region so a search that narrows the table is
  actually announced.

  This is the first component in the kit that composes others. The architecture rule now
  distinguishes atoms — which still never import another component, all 24 of them — from
  composites, which may compose atoms but owe you their logic as a standalone hook.

- cac4b60: Add the form batch: `Form`, `Fieldset` with `FieldsetLegend`, `CheckboxGroup`, `Slider`
  with `SliderThumb`, `OtpField`, `Toggle` and `ToggleGroup`.

  `Form` is the one that closes a real hole. `Field` already wired labels, descriptions and
  `aria-invalid`, but it could only surface what the browser can validate — nothing carried
  a server's answer back to the right control. `Form` takes an `errors` map of field name to
  message and routes each one to its `FieldError`, and hands `onFormSubmit` the values
  already parsed into an object.

  `CheckboxGroup` brings the parent checkbox: list every child in `allValues`, mark one
  `Checkbox` as `parent`, and the group maintains the indeterminate "some but not all" state
  across every individual toggle — the part that is tedious to keep correct by hand.

  `Slider` covers ranges by passing an array and one `SliderThumb` per value; thumbs clamp
  against each other instead of swapping. `OtpField` gives one box per character with paste,
  backspace and arrow keys behaving the way people expect from a code field, and names only
  the first box after the field so a screen reader does not read six unrelated inputs.

  `Toggle` exposes `aria-pressed` rather than `aria-checked`: it is an action you keep
  switched on, not a value you submit. `ToggleGroup` makes a set of them a single tab stop
  with arrow-key navigation, single-choice by default and `multiple` when several can be on
  at once.

  All seven wrap Base UI primitives, so the keyboard behaviour, focus management and ARIA
  state come from a maintained implementation. Each ships a `ThemeMatrix` story, so axe
  audits their contrast across all three brands in both schemes rather than in the default
  theme alone.

- cac4b60: Add `AlertDialog`, `Drawer`, `Collapsible`, `Toolbar`, `ScrollArea` and `Meter`.

  `AlertDialog` is `Dialog` for decisions that cannot be undone. The difference is not
  cosmetic: it carries the `alertdialog` role and cannot be dismissed by clicking the
  backdrop, so the user has to answer rather than closing the question away.

  `Drawer` is `Dialog` plus gestures — a panel that enters from an edge and can be swiped
  shut, with the same focus trapping and Escape handling. `side` picks the edge; match
  `swipeDirection` to it, or the sheet is dismissed in a direction it did not come from.
  The grab handle is decorative, because the swipe is an enhancement and the close control
  is what a keyboard or screen reader user reaches for.

  `Collapsible` is the `Accordion` without the group: one section, no shared state.

  `Toolbar` turns a row of controls into a single tab stop with arrow-key navigation, so
  ten buttons cost one tab instead of ten. Its items drop the toolbar's own styling when
  composed through `render`, so a `danger` button stays red — without that, the toolbar's
  text color landed on the button's red background at 3.26:1 contrast.

  `ScrollArea` draws consistent scrollbars without taking over scrolling itself; wheel,
  touch, keyboard and scroll anchoring stay native.

  `Meter` shows a measurement inside a range — disk used, seats taken. It is not `Progress`
  with different styling: `Progress` says "this task is 60% done and will finish", `Meter`
  says "60% of this capacity is in use", and a screen reader announces them differently.

- cac4b60: Add `Combobox` and `Autocomplete`, the two typeahead controls.

  `Combobox` is the "select with a search box" the kit was missing. `Select` makes you scan
  a list; `Combobox` filters it as you type while keeping the listbox semantics, and still
  refuses anything that is not one of your items. `multiple` turns the input into removable
  chips, one per selection, with the text cursor after them.

  `Autocomplete` looks almost identical and answers a different question: there the typed
  text _is_ the value and the suggestions are only a shortcut. Use it for search boxes and
  for fields that accept anything but usually repeat. The short version — if a typo should
  be rejected, you want `Combobox`; if a typo is a valid answer, you want `Autocomplete`.

  Both bundle the portal, positioner, popup and list, so you compose the items and nothing
  else. The empty state is a prop rather than a child: Base UI renders it as a sibling of
  the list, and passing it as a child would put it inside, where it would be treated as an
  item.

  The render function's item is typed `never` instead of Base UI's `any`, so annotating it
  yourself — `{(fruit: Fruit) => …}` — keeps `any` out of the kit's public types entirely.

  Their shared styling lives in one internal module, because a user cannot tell which of the
  two a given field is and two controls that should look identical must not drift apart.

## 0.2.0

### Minor Changes

- b94cf26: Add the data and feedback components: `Avatar`, `Separator`, `Progress`, `Skeleton`,
  `Alert` and `Table`.

  `Avatar`, `Separator` and `Progress` compose Base UI primitives. The other three are plain
  markup, because the platform already carries the semantics: `Table` wraps the native table
  elements rather than reimplementing rows with divs, and `Skeleton` is a shape that stays
  out of the accessibility tree so the loading state is announced once by its container.

  `Alert` switches to `role="alert"` only for `warning` and `danger`; informational messages
  stay polite instead of interrupting a screen reader.

  This completes the catalogue: 24 components, each with a documentation page carrying its
  import line, props table and copyable example.

- 1ca7820: Add the form components: `Checkbox`, `RadioGroup` with `Radio`, `Switch`, `NumberField`,
  `Select` and `Textarea`.

  All but `Textarea` compose Base UI primitives, so the listbox semantics, roving focus,
  typeahead, numeric parsing and clamping come from a maintained implementation rather than
  from hand-rolled handlers. `Textarea` is a plain `<textarea>` — the platform already gets
  that one right.

  Each is designed to sit inside a `Field`, which supplies the label association and the
  `aria-invalid` wiring. The docs show that composition, and the accessibility tests fail
  the build on an unlabelled control.

  Icons are drawn inline: five paths did not justify an icon dependency.

- 6dd62d7: Add the overlay and navigation components: `Tooltip`, `Popover`, `DropdownMenu`, `Tabs`,
  `Accordion` and `Toast`.

  All compose Base UI primitives, so focus management, popup positioning, roving focus and
  typeahead come from a maintained implementation. Each bundles its portal and positioner,
  so composing one takes a trigger and its content and nothing else.

  `Toast` ships as `<ToastProvider>` plus a `useToast()` hook: mount the provider once in
  your layout and queue toasts from anywhere below it, including from a promise.

- 60fc435: Give the kit a visual identity of its own.

  **Surfaces now have depth.** `--ui-canvas` and `--ui-surface` used to be the same pure
  white, so a `Card` was distinguishable from the page only by a 1px border. The canvas now
  sits below the surface in lightness, and elevation tokens (`--ui-shadow-sm|md|lg`, exposed
  as `shadow-*`) are scheme-aware: on a dark surface a black shadow reads as nothing, so
  there the lift comes from the surface colour instead.

  **The neutrals carry a trace of the brand hue.** Backgrounds, borders and muted text are
  tinted toward blue, green or purple, so the palette reads as one system rather than grey
  with a coloured button in it.

  **Controls are 36px** instead of 40px, radii are slightly rounder, buttons give under the
  pointer, and there is a shared type scale with tighter tracking on the larger sizes. No
  font family is imposed — the kit still inherits the host application's.

  All 42 foreground/background pairs across the three brands and both schemes are verified
  against WCAG AA; the tightest is 4.85:1.

## 0.1.1

### Patch Changes

- c8caec0: Document every component.

  Each component now carries a JSDoc description with a copyable `@example`, which lands
  in the published `.d.ts` and therefore in editor tooltips, not just in the docs site.

  The Storybook site gains a documentation page per component — props table with types and
  descriptions, live example, and the usage snippet shown expanded. `@storybook/addon-docs`
  was missing, which is why the `autodocs` tag had never generated anything.

## 0.1.0

### Minor Changes

- fd6781c: Initial release.

  Six components built on Base UI — `Button`, `Badge`, `Card`, `Dialog`, `Field` and
  `Input` — with two independent theming axes (brand palette via `data-theme`, color
  scheme via `.dark`) driven entirely by CSS custom properties.

  The package is ESM-only, ships `"use client"` boundaries per component so it works
  inside React Server Components, and exposes its tokens both as an uncompiled
  `tokens.css` for Tailwind v4 consumers and as a precompiled `styles.css` for
  everyone else.
