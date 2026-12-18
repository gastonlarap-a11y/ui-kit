import {
  AppShell,
  AppShellContent,
  AppShellHeader,
  AppShellMain,
  AppShellNav,
  AppShellNavGroup,
  AppShellNavItem,
  AppShellSidebar,
  AppShellSidebarHeader,
  AppShellSidebarTrigger,
} from "@galarap/ui";
import { useState } from "react";

import {
  ChartGlyph,
  FolderGlyph,
  HomeGlyph,
  InboxGlyph,
  LogoGlyph,
  UsersGlyph,
} from "../../glyphs.js";

/**
 * The docs page shows the shell inside a frame, so the sidebar is told to fill the frame
 * rather than the viewport. In an application neither override is needed.
 */
export function AppShellCollapsibleGroupsExample() {
  // Controlled, so the application can remember it: here, only while the page is open.
  const [insightsOpen, setInsightsOpen] = useState(false);
  return (
    <div className="h-[32rem] overflow-hidden rounded-(--ui-radius-lg) border border-border">
      <AppShell className="h-full min-h-0">
        <AppShellSidebar className="h-full">
          <AppShellSidebarHeader>
            <LogoGlyph className="size-6 shrink-0 text-accent" />
            <span className="truncate font-semibold group-data-collapsed/sidebar:hidden">
              Acme
            </span>
          </AppShellSidebarHeader>
          <AppShellNav>
            <AppShellNavGroup label="Workspace" collapsible>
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
              collapsible
              open={insightsOpen}
              onOpenChange={setInsightsOpen}
            >
              <AppShellNavItem href="#analytics" icon={<ChartGlyph />}>
                Analytics
              </AppShellNavItem>
              <AppShellNavItem href="#team" icon={<UsersGlyph />}>
                Team
              </AppShellNavItem>
            </AppShellNavGroup>
          </AppShellNav>
        </AppShellSidebar>
        <AppShellContent className="overflow-y-auto">
          <AppShellHeader>
            <AppShellSidebarTrigger />
          </AppShellHeader>
          <AppShellMain>
            <h1 className="text-(length:--ui-text-2xl)/(--ui-text-2xl--line-height) font-semibold">
              Home
            </h1>
            <p className="text-fg-muted">
              Insights is {insightsOpen ? "open" : "closed"}.
            </p>
          </AppShellMain>
        </AppShellContent>
      </AppShell>
    </div>
  );
}
