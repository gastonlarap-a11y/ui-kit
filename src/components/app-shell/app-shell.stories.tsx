import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import {
  ChartGlyph,
  FolderGlyph,
  HomeGlyph,
  InboxGlyph,
  LogoGlyph,
  SettingsGlyph,
  UsersGlyph,
} from "../../../site/glyphs.js";
import {
  expectSchemesDiffer,
  matrixCell,
  ThemeMatrixGrid,
} from "../../../.storybook/theme-matrix.js";
import {
  AppShell,
  AppShellContent,
  AppShellHeader,
  AppShellMain,
  AppShellNav,
  AppShellNavGroup,
  AppShellNavItem,
  AppShellSidebar,
  AppShellSidebarFooter,
  AppShellSidebarHeader,
  AppShellSidebarTrigger,
  type AppShellProps,
} from "./app-shell.js";

const meta = {
  title: "Organisms/AppShell",
  component: AppShell,
} satisfies Meta<typeof AppShell>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The docs page shows the shell inside a frame, so the sidebar is told to fill the frame
 * rather than the viewport. In an application neither override is needed.
 */
function Example({
  foldingGroups = false,
  ...props
}: AppShellProps & { foldingGroups?: boolean }) {
  return (
    <div className="h-[32rem] overflow-hidden rounded-(--ui-radius-lg) border border-border">
      <AppShell {...props} className="h-full min-h-0">
        <AppShellSidebar className="h-full">
          <AppShellSidebarHeader>
            <LogoGlyph className="size-6 shrink-0 text-accent" />
            <span className="truncate font-semibold group-data-collapsed/sidebar:hidden">
              Acme
            </span>
          </AppShellSidebarHeader>
          <AppShellNav>
            <AppShellNavGroup label="Workspace" collapsible={foldingGroups}>
              <AppShellNavItem href="#home" icon={<HomeGlyph />} active>
                Home
              </AppShellNavItem>
              <AppShellNavItem href="#inbox" icon={<InboxGlyph />}>
                Inbox
              </AppShellNavItem>
              <AppShellNavItem href="#projects" icon={<FolderGlyph />}>
                Projects
              </AppShellNavItem>
            </AppShellNavGroup>
            <AppShellNavGroup
              label="Insights"
              collapsible={foldingGroups}
              defaultOpen={false}
            >
              <AppShellNavItem href="#analytics" icon={<ChartGlyph />}>
                Analytics
              </AppShellNavItem>
              <AppShellNavItem href="#team" icon={<UsersGlyph />}>
                Team
              </AppShellNavItem>
            </AppShellNavGroup>
          </AppShellNav>
          <AppShellSidebarFooter>
            <ul>
              <AppShellNavItem href="#settings" icon={<SettingsGlyph />}>
                Settings
              </AppShellNavItem>
            </ul>
          </AppShellSidebarFooter>
        </AppShellSidebar>
        <AppShellContent className="overflow-y-auto">
          <AppShellHeader>
            <AppShellSidebarTrigger />
            <input
              type="search"
              aria-label="Search"
              placeholder="Search…"
              className="h-(--ui-control-height-sm) w-full max-w-64 rounded-(--ui-radius-md) border border-border-strong bg-surface px-3 text-(length:--ui-text-sm)"
            />
          </AppShellHeader>
          <AppShellMain>
            <h1 className="text-(length:--ui-text-2xl)/(--ui-text-2xl--line-height) font-semibold">
              Home
            </h1>
            <p className="text-fg-muted">
              Press ⌘B or Ctrl+B to collapse the sidebar.
            </p>
          </AppShellMain>
        </AppShellContent>
      </AppShell>
    </div>
  );
}

export const Default: Story = {
  render: (args) => <Example {...args} />,
};

/** Starts on the rail. Rest on or focus an icon to read its label. */
export const Collapsed: Story = {
  args: { defaultCollapsed: true },
  render: (args) => <Example {...args} />,
};

/**
 * Behaviour check, not a usage example.
 *
 * The button collapses the sidebar to its 56px rail and says so through
 * `aria-expanded`; the links keep their names and show them as tooltips; ⌘B brings the
 * sidebar back, but not while the reader is typing in a field.
 */
export const CollapsesToARailAndBack: Story = {
  render: (args) => <Example {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const sidebar = canvas.getByRole("complementary", { name: "Sidebar" });
    const toggle = canvas.getByRole("button", { name: "Toggle sidebar" });
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(toggle).toHaveAttribute("aria-controls", sidebar.id);

    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await waitFor(() => expect(sidebar.getBoundingClientRect().width).toBe(56));

    const home = canvas.getByRole("link", { name: "Home" });
    await expect(home).toHaveAttribute("aria-current", "page");
    home.focus();
    await waitFor(() =>
      expect(
        within(document.body).getByText("Home", {
          selector: '[data-slot="tooltip-content"]',
        }),
      ).toBeVisible(),
    );
    // On the trailing side of the rail, not on top of the item above it.
    const tip = within(document.body).getByText("Home", {
      selector: '[data-slot="tooltip-content"]',
    });
    await expect(tip.getBoundingClientRect().left).toBeGreaterThanOrEqual(
      sidebar.getBoundingClientRect().right,
    );

    // Typing in a field: ⌘B is bold there, so the shell leaves it alone.
    await userEvent.click(canvas.getByRole("searchbox", { name: "Search" }));
    await userEvent.keyboard("{Meta>}b{/Meta}");
    await expect(sidebar).toHaveAttribute("data-collapsed");

    toggle.focus();
    await userEvent.keyboard("{Control>}b{/Control}");
    await expect(sidebar).not.toHaveAttribute("data-collapsed");
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
  },
};

/**
 * Behaviour check, not a usage example.
 *
 * A collapsible group's heading is a button that says whether its list is open and
 * names that list. Closed, its links are out of the tab order and out of the
 * accessibility tree; the keyboard opens it. On the rail there is no heading to press,
 * so every item is shown whatever the group's state.
 */
export const GroupsFold: Story = {
  render: (args) => <Example {...args} foldingGroups />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const workspace = canvas.getByRole("button", { name: "Workspace" });
    const insights = canvas.getByRole("button", { name: "Insights" });

    await expect(workspace).toHaveAttribute("aria-expanded", "true");
    await expect(insights).toHaveAttribute("aria-expanded", "false");
    await expect(canvas.getByRole("link", { name: "Home" })).toBeVisible();
    // Folded, a link is kept for the browser's find-in-page and shown to nobody.
    await expect(
      canvasElement.querySelector('a[href="#analytics"]'),
    ).not.toBeVisible();
    // A row tall enough to press (SC 2.5.8), as wide as the sidebar's column.
    await expect(insights.getBoundingClientRect().height).toBe(32);

    insights.focus();
    await userEvent.keyboard("{Enter}");
    await expect(insights).toHaveAttribute("aria-expanded", "true");
    const analytics = await canvas.findByRole("link", { name: "Analytics" });
    await expect(
      canvas.getByRole("list", { name: "Insights" }),
    ).toContainElement(analytics);
    // The chevron is drawn from the heading's own state, which Base UI sets there.
    await expect(insights).toHaveAttribute("data-panel-open");
    await waitFor(() =>
      expect(getComputedStyle(insights.querySelector("svg")!).rotate).toBe(
        "180deg",
      ),
    );

    await userEvent.click(workspace);
    await expect(workspace).toHaveAttribute("aria-expanded", "false");
    await waitFor(() =>
      expect(canvasElement.querySelector('a[href="#home"]')).not.toBeVisible(),
    );

    // The rail: no headings, every destination.
    await userEvent.click(
      canvas.getByRole("button", { name: "Toggle sidebar" }),
    );
    await expect(
      canvas.queryByRole("button", { name: "Workspace" }),
    ).not.toBeInTheDocument();
    await expect(
      await canvas.findByRole("link", { name: "Home" }),
    ).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Team" })).toBeVisible();
  },
};

/**
 * Behaviour check, not a usage example.
 *
 * A folded group stays in the document as `hidden="until-found"`, so the browser's own
 * find-in-page reads its links. The browser fires `beforematch` on the panel when it
 * finds one, and the group opens the way it does for a press.
 */
export const FoldedGroupsAreFoundByThePageSearch: Story = {
  render: (args) => <Example {...args} foldingGroups />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const insights = canvas.getByRole("button", { name: "Insights" });
    const analytics = canvasElement.querySelector<HTMLAnchorElement>(
      'a[href="#analytics"]',
    );
    if (!analytics) throw new Error("a folded group keeps its links mounted");

    const panel = analytics.closest('[data-slot="collapsible-panel"]');
    await expect(panel).toHaveAttribute("hidden", "until-found");
    await expect(analytics).not.toBeVisible();
    // Out of sight is out of reach: the browser refuses it the focus.
    insights.focus();
    analytics.focus();
    await expect(insights).toHaveFocus();

    panel?.dispatchEvent(new Event("beforematch", { bubbles: true }));
    await waitFor(() =>
      expect(insights).toHaveAttribute("aria-expanded", "true"),
    );
    await expect(analytics).toBeVisible();
  },
};

/**
 * Behaviour check, not a usage example.
 *
 * On a phone the sidebar leaves the layout. The same button opens it as a drawer named
 * after the sidebar, with every link at full width; Escape closes it.
 */
export const OpensAsADrawerOnAPhone: Story = {
  globals: { viewport: { value: "mobile2" } },
  render: (args) => <Example {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByRole("complementary")).toBeNull();

    const toggle = canvas.getByRole("button", { name: "Toggle sidebar" });
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(toggle);

    const drawer = await within(document.body).findByRole("dialog", {
      name: "Sidebar",
    });
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    const inbox = within(drawer).getByRole("link", { name: "Inbox" });
    await waitFor(() => expect(inbox).toBeVisible());
    // Full labels in the drawer, whatever the desktop rail was doing.
    await expect(within(drawer).getByText("Workspace")).toBeVisible();

    await userEvent.keyboard("{Escape}");
    await waitFor(() =>
      expect(
        within(document.body).queryByRole("dialog"),
      ).not.toBeInTheDocument(),
    );
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
  },
};

/**
 * Sidebars only: six headers and six `<main>`s on one page would be six banner and six
 * main landmarks. The drawer is portalled and follows the document theme.
 */
export const ThemeMatrix: Story = {
  render: () => (
    <ThemeMatrixGrid>
      {(brand, scheme) => (
        <AppShell className="h-44 min-h-0 w-64" shortcut={false}>
          <AppShellSidebar
            className="h-full"
            label={`Sidebar ${scheme} ${brand}`}
          >
            <AppShellNav label={`Main ${scheme} ${brand}`}>
              <AppShellNavGroup label={`${scheme} ${brand}`}>
                <AppShellNavItem href="#home" icon={<HomeGlyph />} active>
                  Home
                </AppShellNavItem>
                <AppShellNavItem href="#inbox" icon={<InboxGlyph />}>
                  Inbox
                </AppShellNavItem>
              </AppShellNavGroup>
            </AppShellNav>
          </AppShellSidebar>
        </AppShell>
      )}
    </ThemeMatrixGrid>
  ),
  play: async ({ canvasElement }) => {
    const style = (scheme: "light" | "dark", name: string) =>
      getComputedStyle(
        within(matrixCell(canvasElement, scheme, "blue")).getByRole(
          name === "sidebar" ? "complementary" : "link",
          name === "sidebar" ? undefined : { name },
        ),
      );
    await expect(style("light", "sidebar").backgroundColor).not.toBe(
      style("dark", "sidebar").backgroundColor,
    );
    await expect(style("light", "Home").backgroundColor).not.toBe(
      style("dark", "Home").backgroundColor,
    );
    await expect(style("light", "Inbox").color).not.toBe(
      style("dark", "Inbox").color,
    );
    await expectSchemesDiffer(canvasElement);
  },
};
