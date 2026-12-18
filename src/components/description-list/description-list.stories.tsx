import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { classNameArgType } from "../../../.storybook/arg-types.js";
import {
  expectSchemesDiffer,
  matrixCell,
  ThemeMatrixGrid,
} from "../../../.storybook/theme-matrix.js";
import { Badge } from "../badge/badge.js";
import {
  DescriptionList,
  DescriptionListDetails,
  DescriptionListItem,
  DescriptionListTerm,
} from "./description-list.js";

const meta = {
  title: "Molecules/DescriptionList",
  component: DescriptionList,
  argTypes: { className: classNameArgType },
} satisfies Meta<typeof DescriptionList>;

export default meta;
type Story = StoryObj<typeof meta>;

function Customer(props: React.ComponentProps<typeof DescriptionList>) {
  return (
    <DescriptionList {...props}>
      <DescriptionListItem>
        <DescriptionListTerm>Name</DescriptionListTerm>
        <DescriptionListDetails>Ada Lovelace</DescriptionListDetails>
      </DescriptionListItem>
      <DescriptionListItem>
        <DescriptionListTerm>Email</DescriptionListTerm>
        <DescriptionListDetails>ada@example.com</DescriptionListDetails>
      </DescriptionListItem>
      <DescriptionListItem>
        <DescriptionListTerm>Plan</DescriptionListTerm>
        <DescriptionListDetails>
          <Badge variant="accent">Pro</Badge>
        </DescriptionListDetails>
      </DescriptionListItem>
    </DescriptionList>
  );
}

export const Default: Story = {
  render: (args) => <Customer {...args} className="max-w-xl" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // A real description list: each value is announced with its term.
    await expect(canvasElement.querySelector("dl")).toBeInTheDocument();
    await expect(canvas.getAllByRole("term")).toHaveLength(3);
    await expect(canvas.getAllByRole("definition")).toHaveLength(3);

    // Beside each other at this width, and the details take two of the three columns.
    const term = canvas.getByText("Email").getBoundingClientRect();
    const details = canvas.getByText("ada@example.com").getBoundingClientRect();
    await expect(Math.round(term.top)).toBe(Math.round(details.top));
    await expect(details.left).toBeGreaterThan(term.right - 1);
    await expect(details.width).toBeGreaterThan(term.width * 1.5);
  },
};

/** Stacked at every width: for a narrow column, or values that run long. */
export const Vertical: Story = {
  args: { orientation: "vertical" },
  render: (args) => <Customer {...args} className="max-w-xs" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const term = canvas.getByText("Email").getBoundingClientRect();
    const details = canvas.getByText("ada@example.com").getBoundingClientRect();
    await expect(details.top).toBeGreaterThanOrEqual(term.bottom);
    await expect(Math.round(details.left)).toBe(Math.round(term.left));
  },
};

/**
 * Behaviour check, not a usage example.
 *
 * Every row is ruled off from the next and the last one is not, a value with no spaces
 * wraps instead of widening the list, and on a phone a horizontal list stacks.
 */
export const RulesWrapAndStack: Story = {
  globals: { viewport: { value: "mobile1" } },
  render: () => (
    <DescriptionList className="w-64">
      <DescriptionListItem>
        <DescriptionListTerm>Token</DescriptionListTerm>
        <DescriptionListDetails>
          0123456789abcdef0123456789abcdef0123456789abcdef01234
        </DescriptionListDetails>
      </DescriptionListItem>
      <DescriptionListItem>
        <DescriptionListTerm>Created</DescriptionListTerm>
        <DescriptionListDetails>2 March 2026</DescriptionListDetails>
      </DescriptionListItem>
    </DescriptionList>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const list = canvasElement.querySelector("dl");
    const items = canvasElement.querySelectorAll(
      '[data-slot="description-list-item"]',
    );
    await expect(getComputedStyle(items[0] as Element).borderBottomWidth).toBe(
      "1px",
    );
    await expect(getComputedStyle(items[1] as Element).borderBottomWidth).toBe(
      "0px",
    );
    await expect(list?.scrollWidth).toBe(list?.clientWidth);

    const term = canvas.getByText("Created").getBoundingClientRect();
    const details = canvas.getByText("2 March 2026").getBoundingClientRect();
    await expect(details.top).toBeGreaterThanOrEqual(term.bottom);
  },
};

export const ThemeMatrix: Story = {
  render: () => (
    <ThemeMatrixGrid>
      {(brand, scheme) => (
        <DescriptionList orientation="vertical">
          <DescriptionListItem>
            <DescriptionListTerm>Scheme</DescriptionListTerm>
            <DescriptionListDetails>{scheme}</DescriptionListDetails>
          </DescriptionListItem>
          <DescriptionListItem>
            <DescriptionListTerm>Brand</DescriptionListTerm>
            <DescriptionListDetails>{brand}</DescriptionListDetails>
          </DescriptionListItem>
        </DescriptionList>
      )}
    </ThemeMatrixGrid>
  ),
  play: async ({ canvasElement }) => {
    const part = (scheme: "light" | "dark", slot: string) => {
      const element = matrixCell(canvasElement, scheme, "blue").querySelector(
        `[data-slot="${slot}"]`,
      );
      if (!element) throw new Error(`no ${slot} in ${scheme}`);
      return getComputedStyle(element);
    };
    // Term, details and the rule between rows are neutrals: all three flip by scheme.
    await expect(part("light", "description-list-term").color).not.toBe(
      part("dark", "description-list-term").color,
    );
    await expect(part("light", "description-list-details").color).not.toBe(
      part("dark", "description-list-details").color,
    );
    await expect(
      part("light", "description-list-item").borderBottomColor,
    ).not.toBe(part("dark", "description-list-item").borderBottomColor);
    await expectSchemesDiffer(canvasElement);
  },
};
