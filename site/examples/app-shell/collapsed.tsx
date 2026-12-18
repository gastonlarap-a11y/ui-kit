import {
  AppShell,
  AppShellContent,
  AppShellHeader,
  AppShellMain,
  AppShellNav,
  AppShellNavGroup,
  AppShellNavItem,
  type AppShellProps,
  AppShellSidebar,
  AppShellSidebarFooter,
  AppShellSidebarHeader,
  AppShellSidebarTrigger,
} from "@galarap/ui";
import {
  ChartGlyph,
  FolderGlyph,
  HomeGlyph,
  InboxGlyph,
  LogoGlyph,
  SettingsGlyph,
  UsersGlyph,
} from "../../glyphs.js";

/**
 * The docs page shows the shell inside a frame, so the sidebar is told to fill the frame
 * rather than the viewport. In an application neither override is needed.
 */
function Example(props: AppShellProps) {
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
            <AppShellNavGroup label="Workspace">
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
            <AppShellNavGroup label="Insights">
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

export function AppShellCollapsedExample() {
  return <Example defaultCollapsed />;
}
