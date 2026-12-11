import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import {
  expectBrandsDiffer,
  expectSchemesDiffer,
  readPerBrand,
  ThemeMatrixGrid,
} from "../../../.storybook/theme-matrix.js";
import { Field, FieldLabel } from "../field/field.js";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectTrigger,
} from "./select.js";

const meta = {
  title: "Molecules/Select",
  component: Select,
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Compose it inside a `Field`. The trigger has no label of its own, and an unlabelled
 * combobox is unusable with a screen reader.
 */
export const Default: Story = {
  render: (args) => (
    <Field className="max-w-3xs" name="plan">
      <FieldLabel>Plan</FieldLabel>
      <Select {...args}>
        <SelectTrigger placeholder="Choose a plan" />
        <SelectContent>
          <SelectItem value="free">Free</SelectItem>
          <SelectItem value="pro">Pro</SelectItem>
          <SelectItem value="enterprise">Enterprise</SelectItem>
        </SelectContent>
      </Select>
    </Field>
  ),
};

export const WithDefaultValue: Story = {
  render: (args) => (
    <Field className="max-w-3xs" name="plan">
      <FieldLabel>Plan</FieldLabel>
      <Select {...args} defaultValue="pro">
        <SelectTrigger placeholder="Choose a plan" />
        <SelectContent>
          <SelectItem value="free">Free</SelectItem>
          <SelectItem value="pro">Pro</SelectItem>
        </SelectContent>
      </Select>
    </Field>
  ),
};

/**
 * The trigger shows the raw value by default, so `value="pro"` displays as `pro`. Pass
 * `items` to map each value to the label you want shown — needed whenever the stored
 * value is an id or a code rather than something readable.
 */
export const WithLabels: Story = {
  render: (args) => (
    <Field className="max-w-3xs" name="plan">
      <FieldLabel>Plan</FieldLabel>
      <Select
        {...args}
        defaultValue="pro"
        items={{ free: "Free forever", pro: "Pro", enterprise: "Enterprise" }}
      >
        <SelectTrigger placeholder="Choose a plan" />
        <SelectContent>
          <SelectItem value="free">Free forever</SelectItem>
          <SelectItem value="pro">Pro</SelectItem>
          <SelectItem value="enterprise">Enterprise</SelectItem>
        </SelectContent>
      </Select>
    </Field>
  ),
};

export const Grouped: Story = {
  render: (args) => (
    <Field className="max-w-3xs" name="region">
      <FieldLabel>Region</FieldLabel>
      <Select {...args}>
        <SelectTrigger placeholder="Choose a region" />
        <SelectContent>
          <SelectGroup>
            <SelectGroupLabel>Europe</SelectGroupLabel>
            <SelectItem value="eu-west">Ireland</SelectItem>
            <SelectItem value="eu-central">Frankfurt</SelectItem>
          </SelectGroup>
          <SelectGroup>
            <SelectGroupLabel>Americas</SelectGroupLabel>
            <SelectItem value="us-east">Virginia</SelectItem>
            <SelectItem value="sa-east">Sao Paulo</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </Field>
  ),
};

/**
 * The listbox renders in a portal on `document.body`, so these assertions query the
 * whole document rather than the story canvas.
 */
export const OpensAndSelects: Story = {
  tags: ["!autodocs"],
  render: Default.render,
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole("combobox");
    await userEvent.click(trigger);

    const listbox = await within(document.body).findByRole("listbox");
    await waitFor(() => expect(listbox).toBeVisible());

    await userEvent.click(within(listbox).getByRole("option", { name: "Pro" }));

    // Case-insensitive on purpose: without `items` the trigger shows the raw value
    // (`pro`), not the item's label. See the WithLabels story.
    await waitFor(() => expect(trigger).toHaveTextContent(/pro/i));
    // Focus must come back to the trigger, or keyboard users are stranded.
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

/**
 * By default the list opens over the trigger, with the selected item on the trigger's
 * text. Pass `alignItemWithTrigger={false}` to open it beside the trigger as a
 * dropdown, and `side`, `align` and `sideOffset` to say where.
 */
export const OpensBesideTheTrigger: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-8">
      <Field className="w-3xs" name="over">
        <FieldLabel>Over the trigger</FieldLabel>
        <Select {...args} defaultValue="pro">
          <SelectTrigger />
          <SelectContent>
            <SelectItem value="free">Free</SelectItem>
            <SelectItem value="pro">Pro</SelectItem>
            <SelectItem value="enterprise">Enterprise</SelectItem>
          </SelectContent>
        </Select>
      </Field>
      <Field className="w-3xs" name="below">
        <FieldLabel>Below the trigger</FieldLabel>
        <Select {...args} defaultValue="pro">
          <SelectTrigger />
          <SelectContent alignItemWithTrigger={false} align="start">
            <SelectItem value="free">Free</SelectItem>
            <SelectItem value="pro">Pro</SelectItem>
            <SelectItem value="enterprise">Enterprise</SelectItem>
          </SelectContent>
        </Select>
      </Field>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(document.body);

    const open = async (name: string) => {
      const trigger = canvas.getByRole("combobox", { name });
      await userEvent.click(trigger);
      const listbox = await body.findByRole("listbox");
      await waitFor(() => expect(listbox).toBeVisible());
      const positioner = listbox.closest('[data-slot="select-positioner"]');
      if (!(positioner instanceof HTMLElement)) {
        throw new Error("the list is not inside the select positioner");
      }
      return { trigger, listbox, positioner };
    };
    const close = async () => {
      await userEvent.keyboard("{Escape}");
      await waitFor(() => expect(body.queryByRole("listbox")).toBeNull());
    };

    // Base UI marks the item-aligned mode with `data-side="none"`.
    const over = await open("Over the trigger");
    await waitFor(() =>
      expect(over.positioner).toHaveAttribute("data-side", "none"),
    );
    await close();

    const below = await open("Below the trigger");
    await waitFor(() =>
      expect(below.positioner).toHaveAttribute("data-side", "bottom"),
    );
    await expect(below.positioner).toHaveAttribute("data-align", "start");
    // The box, not only the attribute: the list starts the default 4px under the
    // trigger and shares its leading edge.
    await waitFor(async () => {
      const trigger = below.trigger.getBoundingClientRect();
      const list = below.positioner.getBoundingClientRect();
      await expect(Math.round(list.top - trigger.bottom)).toBe(4);
      await expect(Math.round(list.left)).toBe(Math.round(trigger.left));
    });
    await close();
  },
};

/**
 * Triggers only. `SelectContent` is portalled to `<body>` and resolves the theme of
 * `<html>` rather than the subtree its trigger sits in, and a select is modal so only
 * one listbox can be open at a time — see `PortalledDialogFollowsTheDocumentTheme` in
 * `confirm.stories.tsx`, which asserts that limitation once for the whole kit.
 *
 * Both trigger states are rendered: the placeholder is `--ui-fg-muted` and the chosen
 * value is `--ui-fg`, and telling them apart is how you know a select is still empty.
 */
export const ThemeMatrix: Story = {
  parameters: {
    docs: {
      source: {
        code: [
          '<div className="dark">',
          '  <div data-theme="purple">',
          "    <Select>…</Select>",
          "  </div>",
          "</div>",
        ].join("\n"),
      },
    },
  },
  render: (args) => (
    <ThemeMatrixGrid>
      {(brand, scheme) => (
        <div className="flex w-44 flex-col gap-3">
          <Field name={`${scheme}-${brand}-empty`}>
            <FieldLabel>{`${scheme} ${brand}`}</FieldLabel>
            <Select {...args}>
              <SelectTrigger placeholder="Choose a plan" />
              <SelectContent>
                <SelectItem value="free">Free</SelectItem>
                <SelectItem value="pro">Pro</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          <Field name={`${scheme}-${brand}-set`}>
            <FieldLabel>Chosen</FieldLabel>
            <Select {...args} defaultValue="pro" items={{ pro: "Pro" }}>
              <SelectTrigger placeholder="Choose a plan" />
              <SelectContent>
                <SelectItem value="pro">Pro</SelectItem>
              </SelectContent>
            </Select>
          </Field>
        </div>
      )}
    </ThemeMatrixGrid>
  ),
  play: async ({ canvasElement }) => {
    const emptyTrigger = (cell: HTMLElement) =>
      within(cell).getAllByRole("combobox")[0] as HTMLElement;

    await expectBrandsDiffer(
      readPerBrand(canvasElement, "light", emptyTrigger, "borderTopColor"),
    );
    await expectBrandsDiffer(
      readPerBrand(canvasElement, "dark", emptyTrigger, "borderTopColor"),
    );

    // A placeholder must not read as a chosen value.
    for (const scheme of ["light", "dark"] as const) {
      const cell = within(canvasElement).getByTestId(`cell-${scheme}-blue`);
      const [empty, filled] = within(cell).getAllByRole("combobox");
      if (!empty || !filled) throw new Error("the cell rendered one select");
      await expect(
        getComputedStyle(within(empty).getByText("Choose a plan")).color,
      ).not.toBe(getComputedStyle(within(filled).getByText("Pro")).color);
    }

    await expectSchemesDiffer(canvasElement);
  },
};
