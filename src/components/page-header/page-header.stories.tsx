import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ComponentProps } from "react";
import { expect, within } from "storybook/test";

import { PlusGlyph } from "../../../.storybook/glyphs.js";
import {
  expectSchemesDiffer,
  matrixCell,
  ThemeMatrixGrid,
} from "../../../.storybook/theme-matrix.js";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../breadcrumb/breadcrumb.js";
import { Button } from "../button/button.js";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderContent,
  PageHeaderDescription,
  PageHeaderTitle,
} from "./page-header.js";

const meta = {
  title: "Organisms/PageHeader",
  component: PageHeader,
} satisfies Meta<typeof PageHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The header every story here renders; `breadcrumbLabel` keeps two copies distinct. */
function Example({
  breadcrumbLabel,
  ...props
}: ComponentProps<typeof PageHeader> & { breadcrumbLabel?: string }) {
  return (
    <PageHeader {...props}>
      <PageHeaderContent>
        <Breadcrumb label={breadcrumbLabel}>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#billing">Billing</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Invoices</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <PageHeaderTitle>Invoices</PageHeaderTitle>
        <PageHeaderDescription>
          Everything you billed this year, with its payment status.
        </PageHeaderDescription>
      </PageHeaderContent>
      <PageHeaderActions>
        <Button variant="outline">Export</Button>
        <Button>
          <PlusGlyph className="size-4" />
          New invoice
        </Button>
      </PageHeaderActions>
    </PageHeader>
  );
}

export const Default: Story = {
  parameters: {
    docs: {
      source: {
        code: [
          "<PageHeader>",
          "  <PageHeaderContent>",
          "    <Breadcrumb>…</Breadcrumb>",
          "    <PageHeaderTitle>Invoices</PageHeaderTitle>",
          "    <PageHeaderDescription>",
          "      Everything you billed this year, with its payment status.",
          "    </PageHeaderDescription>",
          "  </PageHeaderContent>",
          "  <PageHeaderActions>",
          '    <Button variant="outline">Export</Button>',
          "    <Button>New invoice</Button>",
          "  </PageHeaderActions>",
          "</PageHeader>",
        ].join("\n"),
      },
    },
  },
  render: (args) => <Example {...args} />,
};

/**
 * Behaviour check, not a usage example — kept out of the docs page.
 *
 * One `h1`. In a wide container the actions share the title's row; in a narrow one —
 * the same header, nothing else changed — they drop below it instead of squeezing it.
 */
export const ActionsDropBelowWhenNarrow: Story = {
  tags: ["!autodocs"],
  render: (args) => (
    <div className="flex flex-col gap-8">
      <div data-testid="wide" className="w-[48rem]">
        <Example {...args} breadcrumbLabel="Breadcrumb wide" />
      </div>
      <div data-testid="narrow" className="w-72">
        <Example {...args} breadcrumbLabel="Breadcrumb narrow" />
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByRole("heading", { level: 1 })).toHaveLength(2);

    const boxes = (id: string) => {
      const frame = canvas.getByTestId(id);
      const part = (slot: string) => {
        const el = frame.querySelector(`[data-slot="${slot}"]`);
        if (!el) throw new Error(`no ${slot} in ${id}`);
        return el.getBoundingClientRect();
      };
      return {
        content: part("page-header-content"),
        actions: part("page-header-actions"),
      };
    };

    const wide = boxes("wide");
    await expect(wide.actions.top).toBeLessThan(wide.content.bottom);
    const narrow = boxes("narrow");
    await expect(narrow.actions.top).toBeGreaterThanOrEqual(
      narrow.content.bottom,
    );
  },
};

export const ThemeMatrix: Story = {
  parameters: {
    docs: {
      source: {
        code: [
          '<div className="dark">',
          '  <div data-theme="purple">',
          "    <PageHeader>…</PageHeader>",
          "  </div>",
          "</div>",
        ].join("\n"),
      },
    },
  },
  render: () => (
    <ThemeMatrixGrid>
      {(brand, scheme) => (
        <PageHeader>
          <PageHeaderContent className="basis-auto">
            <PageHeaderTitle className="text-(length:--ui-text-lg)">{`${scheme} ${brand}`}</PageHeaderTitle>
            <PageHeaderDescription>Description</PageHeaderDescription>
          </PageHeaderContent>
        </PageHeader>
      )}
    </ThemeMatrixGrid>
  ),
  play: async ({ canvasElement }) => {
    const color = (scheme: "light" | "dark", slot: string) => {
      const el = matrixCell(canvasElement, scheme, "blue").querySelector(
        `[data-slot="${slot}"]`,
      );
      if (!el) throw new Error(`no ${slot} in ${scheme}`);
      return getComputedStyle(el).color;
    };
    await expect(color("light", "page-header-title")).not.toBe(
      color("dark", "page-header-title"),
    );
    await expect(color("light", "page-header-description")).not.toBe(
      color("dark", "page-header-description"),
    );
    await expectSchemesDiffer(canvasElement);
  },
};
