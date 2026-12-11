import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import {
  expectSchemesDiffer,
  matrixCell,
  ThemeMatrixGrid,
} from "../../../.storybook/theme-matrix.js";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./navigation-menu.js";

const meta = {
  title: "Molecules/NavigationMenu",
  component: NavigationMenu,
} satisfies Meta<typeof NavigationMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

const PRODUCTS = [
  {
    href: "#analytics",
    title: "Analytics",
    text: "Traffic and conversions at a glance.",
  },
  {
    href: "#automations",
    title: "Automations",
    text: "Run a workflow on any event.",
  },
  {
    href: "#reports",
    title: "Reports",
    text: "Scheduled exports for your team.",
  },
];

export const Default: Story = {
  render: (args) => (
    <NavigationMenu {...args}>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Products</NavigationMenuTrigger>
          <NavigationMenuContent className="w-80">
            {PRODUCTS.map((product) => (
              <NavigationMenuLink key={product.href} href={product.href}>
                <span className="font-medium">{product.title}</span>
                <span className="text-fg-muted">{product.text}</span>
              </NavigationMenuLink>
            ))}
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="#docs">Documentation</NavigationMenuLink>
            <NavigationMenuLink href="#changelog">Changelog</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#pricing" active>
            Pricing
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  ),
};

/**
 * Behaviour check, not a usage example — kept out of the docs page.
 *
 * Clicking a trigger opens its panel and marks it expanded; the current page is
 * announced as such; Escape closes the panel and leaves focus on the trigger.
 */
export const OpensAPanelAndMarksTheCurrentPage: Story = {
  tags: ["!autodocs"],
  render: Default.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("navigation")).toBeInTheDocument();
    await expect(canvas.getByRole("link", { name: "Pricing" })).toHaveAttribute(
      "aria-current",
      "page",
    );

    const trigger = canvas.getByRole("button", { name: "Products" });
    await userEvent.click(trigger);
    await waitFor(() =>
      expect(trigger).toHaveAttribute("aria-expanded", "true"),
    );
    const analytics = await within(document.body).findByRole("link", {
      name: /Analytics/,
    });
    await waitFor(() => expect(analytics).toBeVisible());

    await userEvent.keyboard("{Escape}");
    await waitFor(() =>
      expect(trigger).toHaveAttribute("aria-expanded", "false"),
    );
    await expect(trigger).toHaveFocus();
  },
};

/** The bar only; the panel is portalled and follows the document theme. */
export const ThemeMatrix: Story = {
  parameters: {
    docs: {
      source: {
        code: [
          '<div className="dark">',
          '  <div data-theme="purple">',
          "    <NavigationMenu>…</NavigationMenu>",
          "  </div>",
          "</div>",
        ].join("\n"),
      },
    },
  },
  render: (args) => (
    <ThemeMatrixGrid>
      {(brand, scheme) => (
        <NavigationMenu {...args} aria-label={`${scheme} ${brand}`}>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Products</NavigationMenuTrigger>
              <NavigationMenuContent>
                <NavigationMenuLink href="#analytics">
                  Analytics
                </NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink href={`#${scheme}-${brand}`} active>
                Pricing
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      )}
    </ThemeMatrixGrid>
  ),
  play: async ({ canvasElement }) => {
    const trigger = (scheme: "light" | "dark") =>
      within(matrixCell(canvasElement, scheme, "blue")).getByRole("button", {
        name: "Products",
      });
    const active = (scheme: "light" | "dark") =>
      within(matrixCell(canvasElement, scheme, "blue")).getByRole("link", {
        name: "Pricing",
      });
    await expect(getComputedStyle(trigger("light")).color).not.toBe(
      getComputedStyle(trigger("dark")).color,
    );
    await expect(getComputedStyle(active("light")).backgroundColor).not.toBe(
      getComputedStyle(active("dark")).backgroundColor,
    );
    await expectSchemesDiffer(canvasElement);
  },
};
