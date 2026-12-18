import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, userEvent, waitFor, within } from "storybook/test";

import { Field, FieldLabel } from "../field/field.js";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
} from "./combobox.js";

interface Fruit {
  value: string;
  label: string;
}

const FRUITS: Fruit[] = [
  { value: "apple", label: "Apple" },
  { value: "apricot", label: "Apricot" },
  { value: "banana", label: "Banana" },
  { value: "blackberry", label: "Blackberry" },
  { value: "cherry", label: "Cherry" },
  { value: "grape", label: "Grape" },
];

const meta = {
  title: "Molecules/Combobox",
  component: Combobox,
  args: { items: FRUITS },
  /* Written out by hand: Storybook's docgen cannot resolve the props of a generic
     component, so without these the docs page listed none at all. */
  argTypes: {
    items: {
      description:
        "The selectable items. Base UI filters this list as the user types, so the " +
        "filtering and the rendering never disagree.",
      table: {
        type: { summary: "readonly Value[] | readonly Group<Value>[]" },
      },
    },
    multiple: {
      description: "Switches the input to removable chips, one per selection.",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    value: {
      description:
        "Controlled selection: an item, `null`, or an array of items with `multiple`.",
      table: { type: { summary: "Value | Value[] | null" } },
    },
    defaultValue: {
      description: "Uncontrolled starting selection.",
      table: { type: { summary: "Value | Value[] | null" } },
    },
    onValueChange: {
      description: "Called with the new selection and the event details.",
      table: {
        type: { summary: "(value: Value | Value[] | null, details) => void" },
      },
    },
    inputValue: {
      description: "Controlled text in the input, separate from the selection.",
      table: { type: { summary: "string" } },
    },
    onInputValueChange: {
      description: "Called as the user types.",
      table: { type: { summary: "(inputValue: string, details) => void" } },
    },
    itemToStringLabel: {
      description:
        "Turns an object item into the text shown and searched. Needed when items " +
        "are objects without a `label`.",
      table: { type: { summary: "(item: Value) => string" } },
    },
    isItemEqualToValue: {
      description:
        "How an item is matched against the selection, for objects that are not " +
        "the same instance.",
      table: { type: { summary: "(item: Value, value: Value) => boolean" } },
    },
    filter: {
      description: "Replaces the built-in filter; `null` turns filtering off.",
      table: {
        type: { summary: "((item, query) => boolean) | null" },
      },
    },
    name: {
      description: "Submits the selection with a form under this name.",
      table: { type: { summary: "string" } },
    },
    disabled: { table: { type: { summary: "boolean" } } },
    required: { table: { type: { summary: "boolean" } } },
  },
} satisfies Meta<typeof Combobox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="w-full max-w-64">
      <Field name="fruit">
        <FieldLabel>Choose a fruit</FieldLabel>
        <Combobox {...args}>
          <ComboboxInput placeholder="e.g. Apple" />
          <ComboboxContent empty="No fruits found.">
            {(fruit: Fruit) => (
              <ComboboxItem key={fruit.value} value={fruit}>
                {fruit.label}
              </ComboboxItem>
            )}
          </ComboboxContent>
        </Combobox>
      </Field>
    </div>
  ),
};

/** With `multiple`, each selection becomes a chip that can be removed on its own. */
export const Multiple: Story = {
  args: { multiple: true },
  render: (args) => (
    <div className="w-full max-w-72">
      <Field name="fruits">
        <FieldLabel>Choose fruits</FieldLabel>
        <Combobox {...args}>
          <ComboboxChips<Fruit> placeholder="e.g. Apple">
            {(value) =>
              value.map((fruit) => (
                <ComboboxChip
                  key={fruit.value}
                  removeLabel={`Remove ${fruit.label}`}
                >
                  {fruit.label}
                </ComboboxChip>
              ))
            }
          </ComboboxChips>
          <ComboboxContent empty="No fruits found.">
            {(fruit: Fruit) => (
              <ComboboxItem key={fruit.value} value={fruit}>
                {fruit.label}
              </ComboboxItem>
            )}
          </ComboboxContent>
        </Combobox>
      </Field>
    </div>
  ),
};

/** Behaviour check, not a usage example. */
export const TypingFiltersTheList: Story = {
  render: Default.render,
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole("combobox");

    await userEvent.click(input);
    await waitFor(async () => {
      await expect(await screen.findAllByRole("option")).toHaveLength(
        FRUITS.length,
      );
    });

    // "ap" matches Apple and Apricot, and also Grape — the filter is a substring match.
    await userEvent.type(input, "ap");
    await waitFor(async () => {
      const visible = (await screen.findAllByRole("option")).map(
        (option) => option.textContent,
      );
      await expect(visible).toEqual(["Apple", "Apricot", "Grape"]);
    });
  },
};

/** Behaviour check, not a usage example. */
export const NoMatchShowsTheEmptyState: Story = {
  render: Default.render,
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole("combobox");

    await userEvent.click(input);
    await userEvent.type(input, "durian");

    await waitFor(async () => {
      await expect(screen.getByText("No fruits found.")).toBeInTheDocument();
    });
  },
};

/** Behaviour check, not a usage example. */
export const ChipRemoveDeselects: Story = {
  args: { multiple: true },
  render: Multiple.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("combobox");

    await userEvent.click(input);
    await userEvent.click(await screen.findByRole("option", { name: "Apple" }));
    await userEvent.click(
      await screen.findByRole("option", { name: "Cherry" }),
    );

    await waitFor(async () => {
      await expect(
        canvas.getByRole("button", { name: "Remove Apple" }),
      ).toBeInTheDocument();
    });

    // Removing a chip must deselect the item, not just hide the chip.
    await userEvent.click(canvas.getByRole("button", { name: "Remove Apple" }));
    await waitFor(async () => {
      await expect(
        canvas.queryByRole("button", { name: "Remove Apple" }),
      ).not.toBeInTheDocument();
    });
    await expect(
      canvas.getByRole("button", { name: "Remove Cherry" }),
    ).toBeInTheDocument();
  },
};

const BRANDS = ["blue", "green", "purple"] as const;

/**
 * Behaviour check, not a usage example.
 *
 * ArrowLeft from the input moves focus onto the last chip. Base UI sets no
 * `data-highlighted` on a chip, so until the chip styled its own focus the keyboard
 * landed on something that looked exactly like its neighbours.
 */
export const ArrowingOntoAChipHighlightsIt: Story = {
  args: { multiple: true, defaultValue: [FRUITS[0], FRUITS[2]] },
  render: Multiple.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const chips = () => [
      ...canvasElement.querySelectorAll<HTMLElement>(
        '[data-slot="combobox-chip"]',
      ),
    ];
    const fill = (chip: HTMLElement) => getComputedStyle(chip).backgroundColor;
    await expect(chips()).toHaveLength(2);
    const resting = fill(chips()[1]!);

    await userEvent.click(canvas.getByRole("combobox"));
    await userEvent.keyboard("{Escape}{ArrowLeft}");

    await waitFor(() => expect(chips()[1]).toHaveFocus());
    await expect(fill(chips()[1]!)).not.toBe(resting);
    await expect(fill(chips()[0]!)).toBe(resting);
    // The popup animates out before it leaves, and while it does its list belongs to
    // no combobox any more. The audit that follows is of the chips, with the popup gone.
    await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
  },
};

/**
 * Every brand in both color schemes, so axe checks the contrast of all six
 * combinations rather than the `blue`/`light` default alone.
 *
 * The popup is portalled, so only the closed input is audited here — the popup's own
 * contrast is covered by the item styles it shares with `Select`.
 */
export const ThemeMatrix: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      {(["light", "dark"] as const).map((scheme) => (
        <div key={scheme} className={scheme === "dark" ? "dark" : undefined}>
          <div
            data-testid={`row-${scheme}`}
            className="flex flex-wrap gap-4 rounded-lg bg-canvas p-4"
          >
            {BRANDS.map((brand) => (
              <div key={brand} data-theme={brand} className="w-44">
                <Field name={`fruit-${scheme}-${brand}`}>
                  <FieldLabel>{`${scheme} ${brand}`}</FieldLabel>
                  <Combobox items={FRUITS}>
                    <ComboboxInput placeholder="Search" />
                    <ComboboxContent>
                      {(fruit: Fruit) => (
                        <ComboboxItem key={fruit.value} value={fruit}>
                          {fruit.label}
                        </ComboboxItem>
                      )}
                    </ComboboxContent>
                  </Combobox>
                </Field>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(
      getComputedStyle(canvas.getByTestId("row-light")).backgroundColor,
    ).not.toBe(
      getComputedStyle(canvas.getByTestId("row-dark")).backgroundColor,
    );

    // The input surface reads from the neutral tokens, which must flip per scheme.
    const light = canvas.getByRole("combobox", { name: "light blue" });
    const dark = canvas.getByRole("combobox", { name: "dark blue" });
    await expect(getComputedStyle(light).color).not.toBe(
      getComputedStyle(dark).color,
    );
  },
};
