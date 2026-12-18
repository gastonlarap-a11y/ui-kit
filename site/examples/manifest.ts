/**
 * The examples of each component page, in the order they are shown. `file` is the name
 * of the module under `site/examples/<component>/`; the page renders it and prints its
 * source, so what a reader copies is what ran in front of them.
 *
 * `Site/Consistency` refuses a file that is not listed here and an entry with no file.
 */
export interface ExampleEntry {
  file: string;
  title: string;
  description?: string;
  /**
   * Runs the example in a frame of this height, in pixels, instead of in the page. For
   * what is a page in itself or owns part of one: an `AppShell` brings a `<main>`, a
   * `PageHeader` the page's `h1` and every `ToastProvider` a notifications region, and
   * a document has room for one of each.
   */
  frame?: number;
}

export const EXAMPLES: Record<string, readonly ExampleEntry[]> = {
  accordion: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "single",
      title: "Single",
      description: "Only one section open at a time.",
    },
  ],
  alert: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "variants",
      title: "Variants",
    },
    {
      file: "dismissible",
      title: "Dismissible",
    },
  ],
  "alert-dialog": [
    {
      file: "default",
      title: "Default",
    },
  ],
  "app-shell": [
    {
      file: "default",
      frame: 520,
      title: "Default",
    },
    {
      file: "collapsed",
      frame: 520,
      title: "Collapsed",
      description:
        "Starts on the rail. Rest on or focus an icon to read its label.",
    },
    {
      file: "collapsible-groups",
      frame: 520,
      title: "Collapsible groups",
      description:
        "With `collapsible`, a group's label is a button that folds its items. `defaultOpen` says how it starts; `open` and `onOpenChange` let the application remember it. On the rail every item stays reachable, whatever was folded.",
    },
  ],
  autocomplete: [
    {
      file: "default",
      title: "Default",
    },
  ],
  avatar: [
    {
      file: "default",
      title: "Default",
      description:
        "A URL that never resolves, so the fallback is what you see.",
    },
    {
      file: "group",
      title: "Group",
      description:
        "Overlapping stack with the overflow collapsed into a count. The group is named as a whole, because a screen reader reading six avatars in a row tells you nothing.",
    },
    {
      file: "sizes",
      title: "Sizes",
    },
  ],
  badge: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "variants",
      title: "Variants",
    },
    {
      file: "soft",
      title: "Soft",
      description:
        "A tint instead of a fill, for a status that sits in a dense table.",
    },
  ],
  "bar-chart": [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "grouped",
      title: "Grouped",
      description:
        "Two series share each category, and a legend names them. Hover a month, or focus the plot and press the arrow keys, to read both values.",
    },
  ],
  breadcrumb: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "collapsed",
      title: "Collapsed",
      description: "A deep trail collapses its middle levels into an ellipsis.",
    },
    {
      file: "with-a-router-link",
      title: "With a router link",
      description:
        "`render` swaps in your router's link. Here a plain `<a>` with a `data-router` attribute stands in for `NextLink`; the breadcrumb's slot and styling land on it.",
    },
  ],
  button: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "variants",
      title: "Variants",
    },
    {
      file: "sizes",
      title: "Sizes",
    },
    {
      file: "icon-only",
      title: "Icon only",
      description:
        "A glyph-only button. The square matches the height of the same step, so it lines up with text buttons in a row; the `aria-label` is what names it.",
    },
    {
      file: "link",
      title: "Link",
      description:
        "An action that reads as a link. In a row it keeps the height of its size; inside a sentence, `h-auto px-0` sets it flush with the words. What goes to another page is an `<a>`, not this.",
    },
    {
      file: "loading",
      title: "Loading",
    },
    {
      file: "disabled",
      title: "Disabled",
    },
  ],
  calendar: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "range",
      title: "A span of days",
      description:
        'With `mode="range"` two picks make a span. It is reported once both ends are picked, earliest first, and drawn under the pointer in between.',
    },
    {
      file: "limits",
      title: "Limits and days off",
      description:
        "`min` and `max` bound what can be picked, and the calendar does not turn past them. `isDateDisabled` refuses single days — here, weekends — which the keyboard still reaches.",
    },
  ],
  card: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "heading-level",
      title: "Heading level",
      description:
        "`CardTitle` is an `h3` by default, which suits a card inside a section with its own `h2`. A card that is itself a section of the page takes `level={2}`, so the outline never skips a level — axe's `heading-order` checks exactly that.",
    },
  ],
  carousel: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "several-in-view",
      title: "Several in view",
      description:
        "A narrower `CarouselSlide` shows several at once, and the buttons can sit anywhere inside the `Carousel`: here, beside a heading.",
    },
  ],
  checkbox: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "checked",
      title: "Checked",
    },
    {
      file: "indeterminate",
      title: "Indeterminate",
      description:
        "For a parent checkbox whose children are only partly selected.",
    },
    {
      file: "disabled",
      title: "Disabled",
    },
  ],
  "checkbox-group": [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "select-all",
      title: "Select all",
    },
  ],
  code: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "in-a-sentence",
      title: "In a sentence",
      description:
        "It takes the size of the words around it. For one word or one line: a block of code is your own `<pre>`.",
    },
  ],
  collapsible: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "open-by-default",
      title: "Open by default",
    },
  ],
  combobox: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "multiple",
      title: "Multiple",
      description:
        "With `multiple`, each selection becomes a chip that can be removed on its own.",
    },
  ],
  "command-menu": [
    {
      file: "default",
      title: "Default",
    },
  ],
  confirm: [
    {
      file: "default",
      title: "Default",
    },
  ],
  "context-menu": [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "grouped",
      title: "Grouped",
      description:
        "Groups with a label, and an item that keeps its own on/off state.",
    },
  ],
  "data-table": [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "fully-loaded",
      title: "Fully loaded",
      description:
        "Everything switched on: search, selection and a rows-per-page picker.",
    },
    {
      file: "loading",
      title: "Loading",
    },
    {
      file: "empty",
      title: "Empty",
    },
  ],
  "date-picker": [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "in-a-form",
      title: "In a form",
      description:
        "With a `name`, the picked day goes with the form written `YYYY-MM-DD`, whatever the field shows.",
    },
  ],
  "description-list": [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "vertical",
      title: "Vertical",
      description:
        "Stacked at every width: for a narrow column, or values that run long.",
    },
  ],
  dialog: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "with-header-and-close-button",
      title: "With header and close button",
      description:
        'A dialog that is read rather than answered: a header, the corner X and no footer. `size="lg"` gives the content more room than the default `md`.',
    },
  ],
  "donut-chart": [
    {
      file: "default",
      title: "Default",
    },
  ],
  drawer: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "from-the-right",
      title: "From the right",
      description:
        "From the side, for a detail panel that sits next to the list it belongs to.",
    },
  ],
  "dropdown-menu": [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "grouped",
      title: "Grouped",
    },
  ],
  "empty-state": [
    {
      file: "default",
      title: "Default",
      description: "Nothing here yet: say so, and offer the first step.",
    },
    {
      file: "no-results",
      title: "No results",
      description: "Nothing matched: name the query, and offer the way back.",
    },
    {
      file: "status-screen",
      title: "Status screen",
      description:
        "A screen that reports how something went: `tone` tints the disc, and the title says it in words. When the state is the whole page, its title takes `level={1}`.",
    },
  ],
  field: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "with-validation",
      title: "With validation",
    },
    {
      file: "disabled",
      title: "Disabled",
    },
  ],
  fieldset: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "disabled",
      title: "Disabled",
    },
  ],
  "file-upload": [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "with-limits",
      title: "With limits",
      description:
        "`accept` and `maxSize` say what is taken, and `onReject` tells you what was refused and why. Saying it to the user is yours: here, under the field.",
    },
  ],
  form: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "server-errors",
      title: "Server errors",
    },
  ],
  input: [
    {
      file: "default",
      title: "Default",
      description:
        "Standalone. Inside a `Field` the label wiring is automatic — see the Field page.",
    },
    {
      file: "disabled",
      title: "Disabled",
    },
    {
      file: "with-clear-button",
      title: "With clear button",
    },
    {
      file: "password",
      title: "Password",
      description:
        "`revealable` adds a button that shows what was typed and hides it again. It is a toggle with one name, and `revealLabel` is where you translate it.",
    },
  ],
  kbd: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "shortcut",
      title: "Shortcut",
      description:
        "A shortcut is a group. Give a glyph the name a screen reader should say.",
    },
  ],
  "line-chart": [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "area",
      title: "With an area",
      description:
        "`area` washes under the line, down to zero. For one series, read by its height.",
    },
    {
      file: "fitted",
      title: "A fitted axis",
      description:
        "`fitDomain` lets the axis leave zero, to show a small movement of a large number.",
    },
  ],
  menubar: [
    {
      file: "default",
      title: "Default",
      description:
        "Each menu is a `DropdownMenu` whose trigger is a `MenubarTrigger`.",
    },
  ],
  meter: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "formatted",
      title: "Formatted",
    },
    {
      file: "nearly-full",
      title: "Nearly full",
    },
  ],
  "navigation-menu": [
    {
      file: "default",
      title: "Default",
    },
  ],
  "number-field": [
    {
      file: "default",
      title: "Default",
      description:
        "Compose it inside a `Field`. The input carries no label of its own, and an unlabelled form control is unusable with a screen reader.",
    },
    {
      file: "currency",
      title: "Currency",
      description: "`format` takes the options of `Intl.NumberFormat`.",
    },
    {
      file: "disabled",
      title: "Disabled",
    },
  ],
  "otp-field": [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "grouped",
      title: "Grouped",
    },
    {
      file: "masked",
      title: "Masked",
    },
  ],
  "page-header": [
    {
      file: "default",
      frame: 200,
      title: "Default",
    },
  ],
  pagination: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "with-edges",
      title: "With edges",
    },
    {
      file: "many-pages",
      title: "Many pages",
      description:
        "With more pages than fit, the middle collapses into gaps. The first and last page always stay reachable in one click.",
    },
    {
      file: "compact",
      title: "Compact",
      description:
        "For a narrow container. The numbers give way to a status, and the arrows keep working exactly as they do in the full layout.",
    },
  ],
  popover: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "with-form",
      title: "With form",
      description:
        "Unlike a tooltip, a popover can hold controls the user reaches with the keyboard.",
    },
  ],
  "preview-card": [
    {
      file: "default",
      title: "Default",
      description:
        "Rest the pointer on the link. Everything in the card is also on the linked page.",
    },
  ],
  progress: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "indeterminate",
      title: "Indeterminate",
      description:
        "`value={null}` for work whose length is unknown, rather than faking a percentage.",
    },
  ],
  radio: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "with-disabled-option",
      title: "With disabled option",
    },
    {
      file: "cards",
      title: "Cards",
      description:
        "`RadioCard` is the option as a card: the whole card is the target, and what it holds names the radio. The group's `className` lays the cards out.",
    },
  ],
  "scroll-area": [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "both-directions",
      title: "Both directions",
    },
  ],
  select: [
    {
      file: "default",
      title: "Default",
      description:
        "Compose it inside a `Field`. The trigger has no label of its own, and an unlabelled combobox is unusable with a screen reader.",
    },
    {
      file: "with-default-value",
      title: "With default value",
    },
    {
      file: "with-labels",
      title: "With labels",
      description:
        'The trigger shows the raw value by default, so `value="pro"` displays as `pro`. Pass `items` to map each value to the label you want shown — needed whenever the stored value is an id or a code rather than something readable.',
    },
    {
      file: "grouped",
      title: "Grouped",
    },
    {
      file: "opens-beside-the-trigger",
      title: "Opens beside the trigger",
      description:
        "By default the list opens over the trigger, with the selected item on the trigger's text. Pass `alignItemWithTrigger={false}` to open it beside the trigger as a dropdown, and `side`, `align` and `sideOffset` to say where.",
    },
  ],
  separator: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "vertical",
      title: "Vertical",
    },
  ],
  skeleton: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "card-placeholder",
      title: "Card placeholder",
      description:
        "Match the shape of what will replace it, so the layout does not jump.",
    },
  ],
  slider: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "with-value",
      title: "With value",
    },
    {
      file: "stepped",
      title: "Stepped",
    },
    {
      file: "range",
      title: "Range",
      description:
        "Two thumbs over one track. Each needs its own `index` and accessible name.",
    },
    {
      file: "disabled",
      title: "Disabled",
    },
  ],
  sparkline: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "in-a-stat",
      title: "In a stat",
      description:
        "Beside the number it is the shape of. `area` adds a faint wash under the line.",
    },
  ],
  spinner: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "sizes",
      title: "Sizes",
    },
    {
      file: "in-text",
      title: "In text",
      description: "It takes the colour of the text around it.",
    },
  ],
  stat: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "in-cards",
      title: "In cards",
      description:
        "Up is not always good: `trend` draws the arrow and `tone` the colour.",
    },
  ],
  stepper: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "vertical",
      title: "Vertical",
      description:
        'Which step is current is yours to say: here two buttons move it. `orientation="vertical"` stacks the steps, with room for a sentence under each title.',
    },
  ],
  switch: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "on",
      title: "On",
    },
    {
      file: "disabled",
      title: "Disabled",
    },
  ],
  table: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "wide-table-scrolls-from-the-keyboard",
      title: "Wide table scrolls from the keyboard",
      description:
        "A table wider than its container, with nothing focusable in its cells, scrolls sideways — and Safari gives a keyboard user no way into that scroll. `containerProps` makes the scroll box one named tab stop: Tab reaches it, the arrow keys scroll it, and a screen reader announces it as a region.",
    },
  ],
  tabs: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "with-disabled-tab",
      title: "With disabled tab",
    },
    {
      file: "segmented",
      title: "Segmented",
      description:
        '`variant="segmented"` on the list draws a box as tall as an `md` control, with the selected tab filled: for two or three short views that sit in a row of controls.',
    },
  ],
  textarea: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "disabled",
      title: "Disabled",
    },
    {
      file: "autosize",
      title: "Autosize",
      description:
        "Grows with its content. Done in CSS with `field-sizing`, so there is no measuring and no layout thrash per keystroke — and where the browser lacks it, the field simply stays fixed-height.",
    },
  ],
  timeline: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "with-icons",
      title: "With icons",
      description:
        "A glyph in the marker says what kind of event it was before the title is read.",
    },
  ],
  toast: [
    {
      file: "default",
      frame: 280,
      title: "Default",
    },
    {
      file: "from-a-promise",
      frame: 280,
      title: "From a promise",
      description:
        "One toast that follows a promise through loading, success and failure.",
    },
    {
      file: "built-from-parts",
      frame: 280,
      title: "Built from parts",
      description:
        "`viewport={false}` leaves the stack to the product: here one pinned to the other corner, with an action, raised by a manager that lives outside React.",
    },
  ],
  toggle: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "pressed",
      title: "Pressed",
    },
    {
      file: "disabled",
      title: "Disabled",
    },
  ],
  "toggle-group": [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "multiple",
      title: "Multiple",
      description:
        "With `multiple`, formatting options stack instead of replacing each other.",
    },
    {
      file: "vertical",
      title: "Vertical",
    },
  ],
  toolbar: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "grouped",
      title: "Grouped",
      description:
        "Grouped, with a link and the kit's `Button` composed through `render`.",
    },
    {
      file: "vertical",
      title: "Vertical",
    },
  ],
  tooltip: [
    {
      file: "default",
      title: "Default",
    },
    {
      file: "no-delay",
      title: "No delay",
      description:
        "The delay lives on the provider, not on the tooltip. Wrapping a group in one also makes neighbouring tooltips skip the wait once the first has opened.",
    },
  ],
};
