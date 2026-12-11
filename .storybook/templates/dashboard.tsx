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
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CommandMenu,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Kbd,
  KbdGroup,
  PageHeader,
  PageHeaderActions,
  PageHeaderContent,
  PageHeaderDescription,
  PageHeaderTitle,
  Progress,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  type CommandMenuGroup,
} from "@galarap/ui";
import { useMemo, useState } from "react";

import {
  ChartGlyph,
  FolderGlyph,
  HomeGlyph,
  InboxGlyph,
  LogoGlyph,
  PlusGlyph,
  SearchGlyph,
  SettingsGlyph,
  UsersGlyph,
} from "../glyphs.js";

const METRICS = [
  { label: "Revenue", value: "$48,210", change: "+12.4%", up: true },
  { label: "Active subscriptions", value: "2,318", change: "+3.1%", up: true },
  { label: "New customers", value: "184", change: "+8.0%", up: true },
  { label: "Churn", value: "1.9%", change: "+0.3 pts", up: false },
] as const;

const ACTIVITY = [
  {
    who: "Ada Lovelace",
    initials: "AL",
    what: "Upgraded to Pro",
    amount: "$29.00",
    status: "Paid",
  },
  {
    who: "Alan Turing",
    initials: "AT",
    what: "Invoice #1042",
    amount: "$120.00",
    status: "Pending",
  },
  {
    who: "Grace Hopper",
    initials: "GH",
    what: "Added 3 seats",
    amount: "$87.00",
    status: "Paid",
  },
  {
    who: "Edsger Dijkstra",
    initials: "ED",
    what: "Card declined",
    amount: "$29.00",
    status: "Failed",
  },
] as const;

const STATUS = {
  Paid: "success",
  Pending: "warning",
  Failed: "danger",
} as const;

/**
 * The overview of a SaaS workspace: a collapsible sidebar, a header with search, the
 * numbers that matter this month, progress against a goal and the latest activity.
 * ⌘K opens the command menu, ⌘B collapses the sidebar.
 */
export function DashboardPage() {
  const [commandsOpen, setCommandsOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const commands = useMemo<CommandMenuGroup[]>(
    () => [
      {
        label: "Navigation",
        items: [
          {
            id: "home",
            label: "Go to Home",
            onSelect: () => setNotice("Home"),
          },
          {
            id: "customers",
            label: "Go to Customers",
            onSelect: () => setNotice("Customers"),
          },
          {
            id: "settings",
            label: "Go to Settings",
            keywords: ["preferences"],
            onSelect: () => setNotice("Settings"),
          },
        ],
      },
      {
        label: "Actions",
        items: [
          {
            id: "invoice",
            label: "Create invoice",
            onSelect: () => setNotice("Create invoice"),
          },
          {
            id: "invite",
            label: "Invite teammate",
            onSelect: () => setNotice("Invite teammate"),
          },
        ],
      },
    ],
    [],
  );

  return (
    <AppShell>
      <AppShellSidebar>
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
            <AppShellNavItem href="#reports" icon={<ChartGlyph />}>
              Reports
            </AppShellNavItem>
            <AppShellNavItem href="#customers" icon={<UsersGlyph />}>
              Customers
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

      <AppShellContent>
        <AppShellHeader>
          <AppShellSidebarTrigger />
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCommandsOpen(true)}
            className="max-w-64 min-w-0 flex-1 shrink justify-start text-fg-muted"
          >
            <SearchGlyph className="size-4" />
            Search…
            <KbdGroup aria-hidden className="ms-auto max-sm:hidden">
              <Kbd>⌘</Kbd>
              <Kbd>K</Kbd>
            </KbdGroup>
          </Button>
          <div className="ms-auto">
            <DropdownMenu>
              <DropdownMenuTrigger
                aria-label="Account"
                className="rounded-full outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <Avatar className="size-8">
                  <AvatarFallback>AL</AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Billing</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Sign out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </AppShellHeader>

        <AppShellMain className="mx-auto w-full max-w-6xl">
          <PageHeader>
            <PageHeaderContent>
              <PageHeaderTitle>Good morning, Ada</PageHeaderTitle>
              <PageHeaderDescription>
                Here is how the workspace did over the last 30 days.
              </PageHeaderDescription>
            </PageHeaderContent>
            <PageHeaderActions>
              <Button variant="outline">Export</Button>
              <Button>
                <PlusGlyph className="size-4" />
                Create invoice
              </Button>
            </PageHeaderActions>
          </PageHeader>

          {notice ? (
            <p
              role="status"
              className="text-(length:--ui-text-sm) text-fg-muted"
            >
              Ran “{notice}” from the command menu.
            </p>
          ) : null}

          <section aria-labelledby="metrics-heading">
            <h2 id="metrics-heading" className="sr-only">
              This month
            </h2>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {METRICS.map((metric) => (
                <li key={metric.label}>
                  <Card className="h-full">
                    <CardHeader>
                      <CardDescription>{metric.label}</CardDescription>
                      <p className="text-(length:--ui-text-2xl)/(--ui-text-2xl--line-height) font-semibold tracking-(--ui-text-2xl--letter-spacing) tabular-nums">
                        {metric.value}
                      </p>
                    </CardHeader>
                    <CardContent>
                      <Badge variant={metric.up ? "success" : "danger"}>
                        {metric.change}
                      </Badge>{" "}
                      <span className="text-(length:--ui-text-xs) text-fg-muted">
                        vs. last month
                      </span>
                    </CardContent>
                  </Card>
                </li>
              ))}
            </ul>
          </section>

          {/* `min-w-0` on the cards: a grid track will not shrink below its content's width
              otherwise, and the table would push the page sideways on a phone. */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 [&>*]:min-w-0">
            <Card className="lg:col-span-2">
              <CardHeader>
                <h2 className="text-(length:--ui-text-base) leading-none font-semibold">
                  Recent activity
                </h2>
                <CardDescription>
                  Payments and plan changes across all customers.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* On a phone the event and status give way, and `table-fixed` shares the
                    card's width between the columns instead of letting content set it: the
                    table never scrolls, because a scroll box with nothing focusable in it
                    cannot be scrolled from the keyboard. */}
                <Table className="max-sm:table-fixed">
                  <TableCaption className="sr-only">
                    Recent activity
                  </TableCaption>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Customer</TableHead>
                      <TableHead className="max-sm:hidden">Event</TableHead>
                      <TableHead className="max-sm:hidden">Status</TableHead>
                      <TableHead className="w-24 text-end">Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {ACTIVITY.map((row) => (
                      <TableRow key={row.who}>
                        <TableCell>
                          <span className="flex min-w-0 items-center gap-2">
                            <Avatar className="size-7 text-(length:--ui-text-xs)">
                              <AvatarFallback>{row.initials}</AvatarFallback>
                            </Avatar>
                            <span className="truncate">{row.who}</span>
                          </span>
                        </TableCell>
                        <TableCell className="whitespace-nowrap text-fg-muted max-sm:hidden">
                          {row.what}
                        </TableCell>
                        <TableCell className="max-sm:hidden">
                          <Badge variant={STATUS[row.status]}>
                            {row.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-end tabular-nums">
                          {row.amount}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h2 className="text-(length:--ui-text-base) leading-none font-semibold">
                  Goals
                </h2>
                <CardDescription>Quarter to date.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-5">
                <Progress label="Revenue target" value={72} showValue />
                <Progress label="New customers" value={46} showValue />
                <Progress label="Support tickets closed" value={91} showValue />
              </CardContent>
            </Card>
          </div>
        </AppShellMain>
      </AppShellContent>

      <CommandMenu
        groups={commands}
        open={commandsOpen}
        onOpenChange={setCommandsOpen}
      />
    </AppShell>
  );
}
