import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import {
  expectSchemesDiffer,
  matrixCell,
  ThemeMatrixGrid,
} from "../../../.storybook/theme-matrix.js";
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./breadcrumb.js";

const meta = {
  title: "Molecules/Breadcrumb",
  component: Breadcrumb,
} satisfies Meta<typeof Breadcrumb>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Breadcrumb {...args}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#home">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#projects">Projects</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Settings</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
};

/** A deep trail collapses its middle levels into an ellipsis. */
export const Collapsed: Story = {
  render: (args) => (
    <Breadcrumb {...args}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#home">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbEllipsis />
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#billing">Billing</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Invoices</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
};

/**
 * `render` swaps in your router's link. Here a plain `<a>` with a `data-router`
 * attribute stands in for `NextLink`; the breadcrumb's slot and styling land on it.
 */
export const WithARouterLink: Story = {
  parameters: {
    docs: {
      source: {
        code: [
          'import NextLink from "next/link";',
          "",
          '<BreadcrumbLink render={<NextLink href="/projects" />}>',
          "  Projects",
          "</BreadcrumbLink>",
        ].join("\n"),
      },
    },
  },
  render: (args) => (
    <Breadcrumb {...args}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink render={<a href="#projects" data-router="" />}>
            Projects
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Settings</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
};

/**
 * Behaviour check, not a usage example — kept out of the docs page.
 *
 * One named landmark around an ordered list; the current page is announced as such and
 * is not a link; the separators are invisible to assistive tech, so the list has only
 * the real entries; a composed router link keeps the slot.
 */
export const LandmarkCurrentPageAndSeparators: Story = {
  tags: ["!autodocs"],
  render: WithARouterLink.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByRole("navigation", { name: "Breadcrumb" });
    const list = within(nav).getByRole("list");
    await expect(list.tagName).toBe("OL");
    await expect(within(list).getAllByRole("listitem")).toHaveLength(2);

    const current = canvas.getByText("Settings");
    await expect(current).toHaveAttribute("aria-current", "page");
    await expect(canvas.queryByRole("link", { name: "Settings" })).toBeNull();

    const link = canvas.getByRole("link", { name: "Projects" });
    await expect(link).toHaveAttribute("data-router");
    await expect(link).toHaveAttribute("data-slot", "breadcrumb-link");
  },
};

/**
 * Behaviour check, not a usage example — kept out of the docs page.
 *
 * The chevron points from parent to child, so in a right-to-left document it must point
 * the other way.
 */
export const SeparatorMirrorsInRtl: Story = {
  tags: ["!autodocs"],
  render: (args) => (
    <div className="flex flex-col gap-4">
      <div dir="ltr" data-testid="ltr">
        {Default.render?.(args, {} as never)}
      </div>
      <div dir="rtl" data-testid="rtl">
        {Default.render?.({ ...args, label: "Breadcrumb RTL" }, {} as never)}
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const glyph = (id: string) => {
      const svg = within(canvasElement)
        .getByTestId(id)
        .querySelector('[data-slot="breadcrumb-separator"] svg');
      if (!svg) throw new Error(`no separator glyph in ${id}`);
      return getComputedStyle(svg);
    };
    await expect(glyph("ltr").scale).toBe("none");
    await expect(glyph("rtl").scale).toBe("-1 1");
  },
};

export const ThemeMatrix: Story = {
  parameters: {
    docs: {
      source: {
        code: [
          '<div className="dark">',
          '  <div data-theme="purple">',
          "    <Breadcrumb>…</Breadcrumb>",
          "  </div>",
          "</div>",
        ].join("\n"),
      },
    },
  },
  render: (args) => (
    <ThemeMatrixGrid>
      {(brand, scheme) => (
        <Breadcrumb {...args} label={`Breadcrumb ${scheme} ${brand}`}>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href={`#${scheme}-${brand}`}>
                Projects
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{`${scheme} ${brand}`}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      )}
    </ThemeMatrixGrid>
  ),
  play: async ({ canvasElement }) => {
    const link = (scheme: "light" | "dark") =>
      within(matrixCell(canvasElement, scheme, "blue")).getByRole("link");
    // The trail's muted ink and the current page's ink both re-resolve in `.dark`.
    await expect(getComputedStyle(link("light")).color).not.toBe(
      getComputedStyle(link("dark")).color,
    );
    await expect(
      getComputedStyle(
        within(matrixCell(canvasElement, "light", "blue")).getByText(
          "light blue",
        ),
      ).color,
    ).not.toBe(
      getComputedStyle(
        within(matrixCell(canvasElement, "dark", "blue")).getByText(
          "dark blue",
        ),
      ).color,
    );
    await expectSchemesDiffer(canvasElement);
  },
};
