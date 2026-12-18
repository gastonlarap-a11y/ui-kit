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
  CardTitle,
  CommandMenu,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateTitle,
  Field,
  FieldError,
  DonutChart,
  FieldLabel,
  Input,
  Kbd,
  KbdGroup,
  LineChart,
  PageHeader,
  PageHeaderActions,
  PageHeaderContent,
  PageHeaderDescription,
  PageHeaderTitle,
  Progress,
  Sparkline,
  Stat,
  StatChange,
  StatDescription,
  StatLabel,
  StatValue,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  type CommandMenuGroup,
} from "@galarap/ui";
import { useState, type FormEvent } from "react";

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

/* `trend` is the last eight weeks, oldest first: the shape behind each number. */
const METRICS = [
  {
    label: "Revenue",
    value: "$48,210",
    change: "+12.4%",
    tone: "positive",
    trend: [38, 39, 41, 40, 43, 44, 46, 48],
  },
  {
    label: "Active subscriptions",
    value: "2,318",
    change: "+3.1%",
    tone: "positive",
    trend: [2210, 2225, 2240, 2238, 2262, 2280, 2301, 2318],
  },
  {
    label: "New customers",
    value: "184",
    change: "+8.0%",
    tone: "positive",
    trend: [150, 162, 158, 171, 166, 175, 170, 184],
  },
  // Every one of these went up; for churn that is the bad news.
  {
    label: "Churn",
    value: "1.9%",
    change: "+0.3 pts",
    tone: "negative",
    trend: [1.5, 1.6, 1.5, 1.7, 1.6, 1.8, 1.8, 1.9],
  },
] as const;

const MONTHS = [
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
  "Jan",
  "Feb",
  "Mar",
];

const REVENUE = [
  31200, 32900, 34100, 33800, 36500, 38200, 39900, 41300, 40800, 43600, 45100,
  48210,
];

const PLAN_MIX = [
  { name: "Pro", value: 1402 },
  { name: "Team", value: 611 },
  { name: "Free", value: 305 },
];

const dollars = new Intl.NumberFormat("en", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const STATUS = {
  Paid: "success",
  Pending: "warning",
  Failed: "danger",
} as const;

interface Activity {
  who: string;
  initials: string;
  what: string;
  amount: string;
  status: keyof typeof STATUS;
}

const ACTIVITY: Activity[] = [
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
];

/* The sidebar, as data: the item that is current is state, not markup. In an
   application each of these is a route, and `render` on the item takes your router's
   link. */
const NAVIGATION = [
  {
    label: "Workspace",
    items: [
      { name: "Home", icon: HomeGlyph },
      { name: "Inbox", icon: InboxGlyph },
      { name: "Projects", icon: FolderGlyph },
    ],
  },
  {
    label: "Insights",
    items: [
      { name: "Reports", icon: ChartGlyph },
      { name: "Customers", icon: UsersGlyph },
    ],
  },
] as const;

/** What a spreadsheet opens: every cell quoted, and a quote inside one doubled. */
function toCsv(rows: readonly (readonly string[])[]): string {
  return rows
    .map((row) => row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(","))
    .join("\n");
}

function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");
}

/**
 * The overview of a SaaS workspace: a collapsible sidebar, a header with search, the
 * numbers that matter this month, progress against a goal and the latest activity.
 * ⌘K opens the command menu, ⌘B collapses the sidebar.
 */
export function DashboardPage() {
  const [commandsOpen, setCommandsOpen] = useState(false);
  const [invoiceOpen, setInvoiceOpen] = useState(false);
  const [section, setSection] = useState("Home");
  const [signedOut, setSignedOut] = useState(false);
  const [activity, setActivity] = useState(ACTIVITY);
  const [notice, setNotice] = useState("");

  const open = (name: string) => {
    setSection(name);
    setNotice(`Opened ${name}.`);
  };

  const exportActivity = () => {
    const csv = toCsv([
      ["Customer", "Event", "Status", "Amount"],
      ...activity.map((row) => [row.who, row.what, row.status, row.amount]),
    ]);
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "activity.csv";
    link.click();
    URL.revokeObjectURL(url);
    setNotice(`Exported ${activity.length} rows to activity.csv.`);
  };

  const createInvoice = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = form.get("customer");
    const amount = Number(form.get("amount"));
    // Both fields are required, so the browser has already refused an empty form.
    if (typeof name !== "string" || Number.isNaN(amount)) return;
    const customer = name.trim();
    setActivity((rows) => [
      {
        who: customer,
        initials: initialsOf(customer),
        what: `Invoice #${1043 + rows.length - ACTIVITY.length}`,
        amount: `$${amount.toFixed(2)}`,
        status: "Pending",
      },
      ...rows,
    ]);
    setInvoiceOpen(false);
    setNotice(`Created an invoice for ${customer}.`);
  };

  const commands: CommandMenuGroup[] = [
    {
      label: "Navigation",
      items: [
        { id: "home", label: "Go to Home", onSelect: () => open("Home") },
        {
          id: "customers",
          label: "Go to Customers",
          onSelect: () => open("Customers"),
        },
        {
          id: "settings",
          label: "Go to Settings",
          keywords: ["preferences"],
          onSelect: () => open("Settings"),
        },
      ],
    },
    {
      label: "Actions",
      items: [
        {
          id: "invoice",
          label: "Create invoice",
          onSelect: () => setInvoiceOpen(true),
        },
        { id: "export", label: "Export activity", onSelect: exportActivity },
      ],
    },
  ];

  if (signedOut) {
    return (
      <main className="flex min-h-dvh items-center justify-center bg-canvas p-6 text-fg">
        <EmptyState>
          <EmptyStateTitle level={2}>You are signed out</EmptyStateTitle>
          <EmptyStateDescription>
            Your session ended. Sign in again to get back to the workspace.
          </EmptyStateDescription>
          <EmptyStateActions>
            <Button onClick={() => setSignedOut(false)}>Sign in again</Button>
          </EmptyStateActions>
        </EmptyState>
      </main>
    );
  }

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
          {NAVIGATION.map((group) => (
            <AppShellNavGroup key={group.label} label={group.label}>
              {group.items.map((item) => (
                <AppShellNavItem
                  key={item.name}
                  href={`#${item.name.toLowerCase()}`}
                  icon={<item.icon />}
                  active={section === item.name}
                  onClick={(event) => {
                    event.preventDefault();
                    open(item.name);
                  }}
                >
                  {item.name}
                </AppShellNavItem>
              ))}
            </AppShellNavGroup>
          ))}
        </AppShellNav>
        <AppShellSidebarFooter>
          <ul>
            <AppShellNavItem
              href="#settings"
              icon={<SettingsGlyph />}
              active={section === "Settings"}
              onClick={(event) => {
                event.preventDefault();
                open("Settings");
              }}
            >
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
                // The name holds the initials the avatar shows, so someone who speaks
                // to their device can say what they see (SC 2.5.3).
                aria-label="Account, AL"
                className="rounded-full outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid"
              >
                <Avatar className="size-8">
                  <AvatarFallback>AL</AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => open("Profile")}>
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => open("Billing")}>
                  Billing
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setSignedOut(true)}>
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </AppShellHeader>

        <AppShellMain className="mx-auto w-full max-w-6xl">
          {/* Always in the accessibility tree, so a screen reader hears each change to
              it; off the screen until there is something to say. */}
          <p
            role="status"
            className={
              notice ? "text-(length:--ui-text-sm) text-fg-muted" : "sr-only"
            }
          >
            {notice}
          </p>

          {section === "Home" ? (
            <Home
              activity={activity}
              onExport={exportActivity}
              onCreateInvoice={() => setInvoiceOpen(true)}
            />
          ) : (
            <>
              <PageHeader>
                <PageHeaderContent>
                  <PageHeaderTitle>{section}</PageHeaderTitle>
                </PageHeaderContent>
              </PageHeader>
              <EmptyState>
                <EmptyStateTitle level={2}>
                  Nothing is built here yet
                </EmptyStateTitle>
                <EmptyStateDescription>
                  This template builds the Home page. Point this item at a route
                  of your own and its page goes here.
                </EmptyStateDescription>
                <EmptyStateActions>
                  <Button variant="outline" onClick={() => open("Home")}>
                    Back to Home
                  </Button>
                </EmptyStateActions>
              </EmptyState>
            </>
          )}
        </AppShellMain>
      </AppShellContent>

      <CommandMenu
        groups={commands}
        open={commandsOpen}
        onOpenChange={setCommandsOpen}
      />

      <Dialog open={invoiceOpen} onOpenChange={setInvoiceOpen}>
        <DialogContent>
          <DialogTitle>Create invoice</DialogTitle>
          <DialogDescription>
            It is added to recent activity as pending until it is paid.
          </DialogDescription>
          <form onSubmit={createInvoice} className="flex flex-col gap-4">
            <Field name="customer">
              <FieldLabel>Customer</FieldLabel>
              <Input required autoComplete="off" />
              <FieldError />
            </Field>
            <Field name="amount">
              <FieldLabel>Amount in dollars</FieldLabel>
              <Input type="number" min="1" step="0.01" required />
              <FieldError />
            </Field>
            <DialogFooter>
              <DialogClose render={<Button variant="ghost">Cancel</Button>} />
              <Button type="submit">Create invoice</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}

/** The Home page: this month's numbers, the latest activity and the quarter's goals. */
function Home({
  activity,
  onExport,
  onCreateInvoice,
}: {
  activity: readonly Activity[];
  onExport: () => void;
  onCreateInvoice: () => void;
}) {
  return (
    <>
      <PageHeader>
        <PageHeaderContent>
          <PageHeaderTitle>Good morning, Ada</PageHeaderTitle>
          <PageHeaderDescription>
            Here is how the workspace did over the last 30 days.
          </PageHeaderDescription>
        </PageHeaderContent>
        <PageHeaderActions>
          <Button variant="outline" onClick={onExport}>
            Export
          </Button>
          <Button onClick={onCreateInvoice}>
            <PlusGlyph className="size-4" />
            Create invoice
          </Button>
        </PageHeaderActions>
      </PageHeader>

      <section aria-labelledby="metrics-heading">
        <h2 id="metrics-heading" className="sr-only">
          This month
        </h2>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {METRICS.map((metric) => (
            <li key={metric.label}>
              <Card className="h-full">
                <div className="flex items-end justify-between gap-3">
                  <Stat>
                    <StatLabel>{metric.label}</StatLabel>
                    <StatValue>{metric.value}</StatValue>
                    <StatChange trend="up" tone={metric.tone}>
                      {metric.change}
                    </StatChange>
                    <StatDescription>vs. last month</StatDescription>
                  </Stat>
                  <Sparkline
                    aria-label={metric.label + ", last 8 weeks, rising"}
                    data={metric.trend}
                    className="w-20"
                  />
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 [&>*]:min-w-0">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle level={2}>Revenue</CardTitle>
            <CardDescription>Per month, over the last twelve.</CardDescription>
          </CardHeader>
          <CardContent>
            <LineChart
              aria-label="Revenue per month, last 12 months"
              categories={MONTHS}
              series={[{ name: "Revenue", data: REVENUE }]}
              formatValue={(value) => dollars.format(value)}
              categoryLabel="Month"
              maxLabels={6}
              height={200}
              area
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle level={2}>Subscriptions</CardTitle>
            <CardDescription>By plan, today.</CardDescription>
          </CardHeader>
          <CardContent>
            <DonutChart aria-label="Subscriptions by plan" data={PLAN_MIX}>
              <strong>2,318</strong> active
            </DonutChart>
          </CardContent>
        </Card>
      </div>

      {/* `min-w-0` on the cards: a grid track will not shrink below its content's width
              otherwise, and the table would push the page sideways on a phone. */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 [&>*]:min-w-0">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle level={2}>Recent activity</CardTitle>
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
              <TableCaption className="sr-only">Recent activity</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead className="max-sm:hidden">Event</TableHead>
                  <TableHead className="max-sm:hidden">Status</TableHead>
                  <TableHead className="w-24 text-end">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {activity.map((row) => (
                  <TableRow key={`${row.who} ${row.what}`}>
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
                      <Badge variant={STATUS[row.status]}>{row.status}</Badge>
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
            <CardTitle level={2}>Goals</CardTitle>
            <CardDescription>Quarter to date.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            <Progress label="Revenue target" value={72} showValue />
            <Progress label="New customers" value={46} showValue />
            <Progress label="Support tickets closed" value={91} showValue />
          </CardContent>
        </Card>
      </div>
    </>
  );
}
