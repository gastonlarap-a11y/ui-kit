import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { Badge } from "../components/badge/badge.js";
import { Button } from "../components/button/button.js";
import { Card, CardContent } from "../components/card/card.js";
import { Input } from "../components/input/input.js";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "../components/select/select.js";
import { Toggle } from "../components/toggle/toggle.js";
import {
  Toolbar,
  ToolbarButton,
  ToolbarLink,
  ToolbarSeparator,
} from "../components/toolbar/toolbar.js";
import { cn } from "../lib/cn.js";

/**
 * The control scale, measured instead of agreed.
 *
 * `size` means a box height before it means anything else: `sm`, `md` and `lg` are 32, 36
 * and 44 CSS pixels, and every control that can sit in a row with a button honours them.
 * That is what lets a search field, its dropdown and its action button line up without
 * anyone reaching for a `className`.
 *
 * It was not always true. `DataTable` used to write `className="h-8 w-20"` onto a
 * `SelectTrigger` by hand so it would match the `size="sm"` buttons of the `Pagination`
 * beside it. This story is what stops the next such coincidence from going unnoticed —
 * including the one below it, which is why `ToolbarItemsAreFixedAtSmall` exists.
 */
const meta = {
  title: "Guides/Sizing",
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const SIZES = ["sm", "md", "lg"] as const;

/** The contract, in CSS pixels. Changing one of these is a deliberate design decision. */
const HEIGHTS: Record<(typeof SIZES)[number], number> = {
  sm: 32,
  md: 36,
  lg: 44,
};

/**
 * The step each guide reads, written out in full so Tailwind can see the class names.
 * They are the same custom properties the controls read, so a restated scale moves the
 * guides with the controls instead of leaving them at the kit's default.
 */
const GUIDE_HEIGHT: Record<(typeof SIZES)[number], string> = {
  sm: "h-(--ui-control-height-sm)",
  md: "h-(--ui-control-height-md)",
  lg: "h-(--ui-control-height-lg)",
};

/**
 * One row per size: the four controls that have to agree on a height, drawn between two
 * dashed guides set to that height. A control that drifted would cross a guide.
 *
 * The guides only appear once the card is wide enough for a row to sit on one line
 * (`@container` on the card's content): wrapped onto several lines, the controls no
 * longer share a baseline and a guide through the middle of them would mean nothing.
 */
function Row({
  size,
  heights = HEIGHTS,
}: {
  size: (typeof SIZES)[number];
  heights?: Record<(typeof SIZES)[number], number>;
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <div className="flex w-24 items-center gap-2">
        <Badge variant="outline">{size}</Badge>
        <span className="text-(length:--ui-text-xs)/(--ui-text-xs--line-height) text-fg-muted tabular-nums">
          {heights[size]}px
        </span>
      </div>
      <div
        data-testid={`row-${size}`}
        className="relative isolate flex flex-wrap items-center gap-3"
      >
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute -inset-x-3 top-1/2 -z-10 hidden -translate-y-1/2 border-y border-dashed border-accent/40 @min-[36rem]:block",
            GUIDE_HEIGHT[size],
          )}
        />
        <Input
          size={size}
          aria-label={`Search ${size}`}
          placeholder="Search"
          className="w-40"
        />
        <Select>
          <SelectTrigger
            size={size}
            aria-label={`Plan ${size}`}
            placeholder="Plan"
            className="w-32"
          />
          <SelectContent>
            <SelectItem value="free">Free</SelectItem>
            <SelectItem value="pro">Pro</SelectItem>
          </SelectContent>
        </Select>
        <Toggle size={size} aria-label={`Bold ${size}`}>
          B
        </Toggle>
        <Button size={size}>Save</Button>
      </div>
    </div>
  );
}

export const Scale: Story = {
  parameters: {
    docs: {
      source: {
        code: [
          '<Input size="sm" />',
          '<SelectTrigger size="sm" />',
          '<Toggle size="sm" />',
          '<Button size="sm">Save</Button>',
        ].join("\n"),
      },
    },
  },
  render: () => (
    <Card>
      <CardContent className="@container flex flex-col gap-6">
        {SIZES.map((size) => (
          <Row key={size} size={size} />
        ))}
      </CardContent>
    </Card>
  ),
};

/**
 * Behaviour check, not a usage example — kept out of the docs page.
 *
 * Every control of a given size is the same height, and that height is the documented one.
 */
export const ControlsOfOneSizeAlign: Story = {
  tags: ["!autodocs"],
  render: Scale.render,
  play: async ({ canvasElement }) => {
    const mismatches: string[] = [];

    for (const size of SIZES) {
      const row = within(canvasElement).getByTestId(`row-${size}`);
      /* `Input` renders a group around its field, so the box that has to line up is the
         group — the field inside it is the content box, two pixels shorter. */
      const field = within(row).getByRole("textbox");
      const inputGroup = field.closest('[data-slot="input-wrapper"]');
      if (!inputGroup) throw new Error("the input rendered no group");

      const controls: Array<[string, Element]> = [
        ["input", inputGroup],
        ["select", within(row).getByRole("combobox")],
        ["toggle", within(row).getByRole("button", { name: `Bold ${size}` })],
        ["button", within(row).getByRole("button", { name: "Save" })],
      ];

      for (const [name, element] of controls) {
        // `getBoundingClientRect` rather than a class assertion: what matters is the box
        // the reader sees, and a class check would pass while a padding change quietly
        // pushed one control taller than the rest.
        const height = element.getBoundingClientRect().height;
        if (Math.round(height) !== HEIGHTS[size]) {
          mismatches.push(
            `${size}/${name}: ${Math.round(height)}px, expected ${HEIGHTS[size]}px`,
          );
        }
      }
    }

    await expect(mismatches).toEqual([]);
  },
};

/**
 * Behaviour check, not a usage example — kept out of the docs page.
 *
 * `Toolbar` is the one place in the kit where the scale is honoured without a `size` prop.
 * Its items read the `sm` step (`h-(--ui-control-height-sm)`) and take no `size`,
 * deliberately: a toolbar is a dense row of icon-sized actions and there is no second
 * size for it to be. What was missing is that
 * 32px was a coincidence rather than a contract — nothing connected `ToolbarButton` to
 * `Button` `sm`, so either could have moved without the other noticing.
 *
 * This is the connection. A toolbar item, a toolbar link and a composed `Button size="sm"`
 * are rendered in the same row and asserted to be the same documented height, which is the
 * only thing that actually has to hold: they sit next to each other, so they must line up.
 */
export const ToolbarItemsAreFixedAtSmall: Story = {
  tags: ["!autodocs"],
  render: () => (
    <Toolbar aria-label="Text formatting">
      <ToolbarButton>Bold</ToolbarButton>
      <ToolbarSeparator />
      <ToolbarLink href="#sizing">Docs</ToolbarLink>
      <ToolbarSeparator />
      {/* Composed rather than plain, because composition is the documented usage and it
          is what would break first: `ToolbarButton` drops its own classes when `render`
          is present, so the height then comes entirely from `Button`. */}
      <ToolbarButton
        render={
          <Button size="sm" variant="ghost">
            Save
          </Button>
        }
      />
    </Toolbar>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const mismatches: string[] = [];

    const items: Array<[string, Element]> = [
      ["toolbar-button", canvas.getByRole("button", { name: "Bold" })],
      ["toolbar-link", canvas.getByRole("link", { name: "Docs" })],
      ["composed-button", canvas.getByRole("button", { name: "Save" })],
    ];

    for (const [name, element] of items) {
      const height = Math.round(element.getBoundingClientRect().height);
      if (height !== HEIGHTS.sm) {
        mismatches.push(`${name}: ${height}px, expected ${HEIGHTS.sm}px`);
      }
    }

    await expect(mismatches).toEqual([]);
  },
};

/** A denser scale than the kit's, of the kind a desktop application might restate. */
const COMPACT: Record<(typeof SIZES)[number], number> = {
  sm: 24,
  md: 28,
  lg: 36,
};

/**
 * Behaviour check, not a usage example — kept out of the docs page.
 *
 * The heights are `--ui-control-height-sm|md|lg`, not classes, so a host can restate them
 * once for its own density. This proves the restatement reaches every control that has to
 * line up — including `Toolbar`, which reads the `sm` step without taking a `size` — so a
 * control that went back to a hard-coded `h-9` would be the one left standing tall.
 */
export const RestatedScaleMovesEveryControl: Story = {
  tags: ["!autodocs"],
  render: () => (
    <div
      className="flex flex-col gap-4"
      style={
        {
          "--ui-control-height-sm": `${COMPACT.sm}px`,
          "--ui-control-height-md": `${COMPACT.md}px`,
          "--ui-control-height-lg": `${COMPACT.lg}px`,
        } as React.CSSProperties
      }
    >
      {SIZES.map((size) => (
        <Row key={size} size={size} heights={COMPACT} />
      ))}
      <Toolbar aria-label="Compact toolbar">
        <ToolbarButton>Bold</ToolbarButton>
      </Toolbar>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const mismatches: string[] = [];

    for (const size of SIZES) {
      const row = within(canvasElement).getByTestId(`row-${size}`);
      const inputGroup = within(row)
        .getByRole("textbox")
        .closest('[data-slot="input-wrapper"]');
      if (!inputGroup) throw new Error("the input rendered no group");

      const controls: Array<[string, Element]> = [
        ["input", inputGroup],
        ["select", within(row).getByRole("combobox")],
        ["toggle", within(row).getByRole("button", { name: `Bold ${size}` })],
        ["button", within(row).getByRole("button", { name: "Save" })],
      ];

      for (const [name, element] of controls) {
        const height = Math.round(element.getBoundingClientRect().height);
        if (height !== COMPACT[size]) {
          mismatches.push(
            `${size}/${name}: ${height}px, expected ${COMPACT[size]}px`,
          );
        }
      }
    }

    const toolbarItem = within(canvasElement).getByRole("button", {
      name: "Bold",
    });
    const toolbarHeight = Math.round(
      toolbarItem.getBoundingClientRect().height,
    );
    if (toolbarHeight !== COMPACT.sm) {
      mismatches.push(`toolbar: ${toolbarHeight}px, expected ${COMPACT.sm}px`);
    }

    await expect(mismatches).toEqual([]);
  },
};
