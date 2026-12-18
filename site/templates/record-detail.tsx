import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  buttonVariants,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  ConfirmProvider,
  DescriptionList,
  DescriptionListDetails,
  DescriptionListItem,
  DescriptionListTerm,
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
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
  FieldLabel,
  Form,
  Input,
  PageHeader,
  PageHeaderActions,
  PageHeaderContent,
  PageHeaderDescription,
  PageHeaderTitle,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  Skeleton,
  Stat,
  StatChange,
  StatDescription,
  StatLabel,
  StatValue,
  Textarea,
  Timeline,
  TimelineDescription,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
  ToastProvider,
  useConfirm,
  useToast,
} from "@galarap/ui";
import { useCallback, useEffect, useState } from "react";

/* Stand-in for your API. */
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const PLANS = { free: "Free", pro: "Pro", business: "Business" } as const;
type Plan = keyof typeof PLANS;

interface Customer {
  id: string;
  name: string;
  email: string;
  company: string;
  plan: Plan;
  suspended: boolean;
  since: string;
  address: readonly string[];
}

interface Activity {
  id: string;
  title: string;
  description?: string;
  at: string;
  tone?: "neutral" | "accent" | "success" | "warning" | "danger";
}

const CUSTOMER: Customer = {
  id: "cus_9f3kQ2xLm7",
  name: "Ada Lovelace",
  email: "ada@analytical.example",
  company: "Analytical Engines Ltd",
  plan: "pro",
  suspended: false,
  since: "2024-06-12",
  address: ["12 St James's Square", "London SW1Y 4JH", "United Kingdom"],
};

const ACTIVITY: readonly Activity[] = [
  {
    id: "a4",
    title: "Invoice #1042 sent",
    description: "$120.00, due 15 March.",
    at: "2026-03-01T09:00:00Z",
  },
  {
    id: "a3",
    title: "Payment received",
    description: "$120.00 for invoice #1041, Visa ending in 4242.",
    at: "2026-02-02T10:14:00Z",
    tone: "success",
  },
  {
    id: "a2",
    title: "Upgraded to Pro",
    description: "From Free, with 12 seats.",
    at: "2025-01-20T15:30:00Z",
    tone: "accent",
  },
  { id: "a1", title: "Account created", at: "2024-06-12T08:05:00Z" },
];

const date = new Intl.DateTimeFormat("en", { dateStyle: "long" });
const dateTime = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeStyle: "short",
});

/**
 * Everything about one record — here a customer: who they are, the numbers that sum
 * them up, their details, and what has happened to them, newest first.
 *
 * The page loads, and says so; a load that fails offers a retry. Editing saves into the
 * details and into the activity, a note joins the timeline, suspending flips the badge,
 * and deleting asks first and can be undone.
 */
export function RecordDetailPage({
  loadFails = false,
  initialActivity = ACTIVITY,
  customersHref = "#customers",
}: {
  /** Makes the first load fail, to show the error state. The retry succeeds. */
  loadFails?: boolean;
  initialActivity?: readonly Activity[];
  /** Where the breadcrumb and "Back to customers" lead. Point it at your own route. */
  customersHref?: string;
}) {
  return (
    <ToastProvider>
      <ConfirmProvider>
        <RecordDetail
          loadFails={loadFails}
          initialActivity={initialActivity}
          customersHref={customersHref}
        />
      </ConfirmProvider>
    </ToastProvider>
  );
}

type Load = "loading" | "failed" | "ready";

function RecordDetail({
  loadFails,
  initialActivity,
  customersHref,
}: {
  loadFails: boolean;
  initialActivity: readonly Activity[];
  customersHref: string;
}) {
  const [load, setLoad] = useState<Load>("loading");
  const [attempt, setAttempt] = useState(0);
  const [customer, setCustomer] = useState(CUSTOMER);
  const [activity, setActivity] = useState(initialActivity);
  const [deleted, setDeleted] = useState(false);
  const [editing, setEditing] = useState(false);
  const confirm = useConfirm();
  const toast = useToast();

  useEffect(() => {
    let current = true;
    void wait(500).then(() => {
      if (current) setLoad(loadFails && attempt === 0 ? "failed" : "ready");
    });
    return () => {
      current = false;
    };
  }, [loadFails, attempt]);

  const record = useCallback((entry: Omit<Activity, "id" | "at">) => {
    setActivity((all) => [
      { id: crypto.randomUUID(), at: new Date().toISOString(), ...entry },
      ...all,
    ]);
  }, []);

  async function remove() {
    const ok = await confirm({
      title: `Delete ${customer.name}?`,
      description:
        "Their subscription is cancelled and their invoices are kept. You can undo this for 30 days.",
      confirmLabel: "Delete customer",
      destructive: true,
    });
    if (ok) setDeleted(true);
  }

  function toggleSuspended() {
    const suspended = !customer.suspended;
    setCustomer({ ...customer, suspended });
    record(
      suspended
        ? { title: "Account suspended", tone: "warning" }
        : { title: "Account reactivated", tone: "success" },
    );
    toast.add({
      title: suspended ? "Account suspended" : "Account reactivated",
    });
  }

  const crumbs = (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href={customersHref}>Customers</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>{customer.name}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );

  if (load === "loading") {
    return (
      <main
        aria-busy
        className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-10 md:px-6"
      >
        <h1 className="sr-only">Loading customer</h1>
        <Skeleton className="h-5 w-48" />
        <Skeleton className="h-9 w-72 max-w-full" />
        <div className="grid gap-4 sm:grid-cols-3">
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
        </div>
        <Skeleton className="h-64" />
      </main>
    );
  }

  if (load === "failed") {
    return (
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-10 md:px-6">
        <h1 className="sr-only">Customer</h1>
        <Alert variant="danger">
          <AlertTitle>We could not load this customer</AlertTitle>
          <AlertDescription>
            The request did not go through. Nothing was changed.
          </AlertDescription>
        </Alert>
        <div>
          <Button
            onClick={() => {
              setLoad("loading");
              setAttempt(attempt + 1);
            }}
          >
            Try again
          </Button>
        </div>
      </main>
    );
  }

  if (deleted) {
    return (
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-10 md:px-6">
        <h1 className="sr-only">Customer</h1>
        <EmptyState>
          <EmptyStateTitle>{customer.name} was deleted</EmptyStateTitle>
          <EmptyStateDescription>
            The record is kept for 30 days in case this was a mistake.
          </EmptyStateDescription>
          <EmptyStateActions>
            <Button
              onClick={() => {
                setDeleted(false);
                toast.add({ title: `Restored ${customer.name}` });
              }}
            >
              Undo
            </Button>
            <a
              href={customersHref}
              className={buttonVariants({ variant: "outline" })}
            >
              Back to customers
            </a>
          </EmptyStateActions>
        </EmptyState>
      </main>
    );
  }

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-10 md:px-6">
      {crumbs}
      <PageHeader>
        <PageHeaderContent>
          <PageHeaderTitle className="flex flex-wrap items-center gap-3">
            {customer.name}
            <Badge
              appearance="soft"
              variant={customer.suspended ? "warning" : "success"}
            >
              {customer.suspended ? "Suspended" : "Active"}
            </Badge>
          </PageHeaderTitle>
          <PageHeaderDescription>
            {customer.company} · customer since{" "}
            <time dateTime={customer.since}>
              {date.format(new Date(customer.since))}
            </time>
          </PageHeaderDescription>
        </PageHeaderContent>
        <PageHeaderActions>
          <Button variant="outline" onClick={() => setEditing(true)}>
            Edit
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="outline">More</Button>}
            />
            <DropdownMenuContent positionerProps={{ align: "end" }}>
              <DropdownMenuItem onClick={toggleSuspended}>
                {customer.suspended ? "Reactivate account" : "Suspend account"}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-danger"
                onClick={() => void remove()}
              >
                Delete customer
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </PageHeaderActions>
      </PageHeader>

      <section aria-labelledby="summary-heading">
        <h2 id="summary-heading" className="sr-only">
          Summary
        </h2>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <li>
            <Card className="h-full">
              <Stat>
                <StatLabel>Lifetime value</StatLabel>
                <StatValue>$4,820</StatValue>
                <StatChange trend="up">+$120</StatChange>
                <StatDescription>this month</StatDescription>
              </Stat>
            </Card>
          </li>
          <li>
            <Card className="h-full">
              <Stat>
                <StatLabel>Open invoices</StatLabel>
                <StatValue>1</StatValue>
                <StatDescription>$120.00, due 15 March</StatDescription>
              </Stat>
            </Card>
          </li>
          <li>
            <Card className="h-full">
              <Stat>
                <StatLabel>Seats in use</StatLabel>
                <StatValue>12 of 20</StatValue>
                <StatChange trend="flat">No change</StatChange>
                <StatDescription>since last month</StatDescription>
              </Stat>
            </Card>
          </li>
        </ul>
      </section>

      {/* `min-w-0`: a grid track will not shrink below its content otherwise, and a long
          email would push the page sideways on a phone. */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5 [&>*]:min-w-0">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle level={2}>Details</CardTitle>
          </CardHeader>
          <CardContent>
            <DescriptionList>
              <DescriptionListItem>
                <DescriptionListTerm>Email</DescriptionListTerm>
                <DescriptionListDetails>
                  <a
                    href={`mailto:${customer.email}`}
                    className="underline underline-offset-4"
                  >
                    {customer.email}
                  </a>
                </DescriptionListDetails>
              </DescriptionListItem>
              <DescriptionListItem>
                <DescriptionListTerm>Company</DescriptionListTerm>
                <DescriptionListDetails>
                  {customer.company}
                </DescriptionListDetails>
              </DescriptionListItem>
              <DescriptionListItem>
                <DescriptionListTerm>Plan</DescriptionListTerm>
                <DescriptionListDetails>
                  <Badge appearance="soft" variant="accent">
                    {PLANS[customer.plan]}
                  </Badge>
                </DescriptionListDetails>
              </DescriptionListItem>
              <DescriptionListItem>
                <DescriptionListTerm>Billing address</DescriptionListTerm>
                <DescriptionListDetails>
                  {customer.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </DescriptionListDetails>
              </DescriptionListItem>
              <DescriptionListItem>
                <DescriptionListTerm>Customer ID</DescriptionListTerm>
                <DescriptionListDetails>
                  <CustomerId id={customer.id} />
                </DescriptionListDetails>
              </DescriptionListItem>
            </DescriptionList>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle level={2}>Activity</CardTitle>
            <CardDescription>Newest first.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-6">
            <Form
              className="flex flex-col gap-2"
              onFormSubmit={(values, details) => {
                record({
                  title: "Note added",
                  description: String(values.note).trim(),
                  tone: "accent",
                });
                (details.event.target as HTMLFormElement).reset();
              }}
            >
              <Field name="note">
                <FieldLabel>Add a note</FieldLabel>
                <Textarea
                  size="sm"
                  required
                  placeholder="Called about the March invoice…"
                />
                <FieldError match="valueMissing">
                  Write the note first.
                </FieldError>
              </Field>
              <div>
                <Button type="submit" size="sm" variant="outline">
                  Add note
                </Button>
              </div>
            </Form>
            {activity.length === 0 ? (
              <EmptyState className="py-4">
                <EmptyStateTitle level={3}>No activity yet</EmptyStateTitle>
                <EmptyStateDescription>
                  Notes, payments and changes to this customer show up here.
                </EmptyStateDescription>
              </EmptyState>
            ) : (
              <Timeline aria-label="Activity">
                {activity.map((entry) => (
                  <TimelineItem key={entry.id} tone={entry.tone}>
                    <TimelineTitle>{entry.title}</TimelineTitle>
                    {entry.description ? (
                      <TimelineDescription>
                        {entry.description}
                      </TimelineDescription>
                    ) : null}
                    <TimelineTime dateTime={entry.at}>
                      {dateTime.format(new Date(entry.at))}
                    </TimelineTime>
                  </TimelineItem>
                ))}
              </Timeline>
            )}
          </CardContent>
        </Card>
      </div>

      <Dialog open={editing} onOpenChange={setEditing}>
        <DialogContent>
          <DialogCloseButton />
          <DialogHeader>
            <DialogTitle>Edit customer</DialogTitle>
            <DialogDescription>
              Changes apply as soon as you save.
            </DialogDescription>
          </DialogHeader>
          <Form
            className="flex flex-col gap-4"
            onFormSubmit={(values) => {
              setCustomer({
                ...customer,
                name: String(values.name).trim(),
                email: String(values.email).trim(),
                plan: (values.plan as Plan | undefined) ?? customer.plan,
              });
              record({ title: "Details updated" });
              toast.add({ title: "Saved changes" });
              setEditing(false);
            }}
          >
            <Field name="name">
              <FieldLabel>Name</FieldLabel>
              <Input required defaultValue={customer.name} />
              <FieldError match="valueMissing">Enter a name.</FieldError>
            </Field>
            <Field name="email">
              <FieldLabel>Email</FieldLabel>
              <Input type="email" required defaultValue={customer.email} />
              <FieldError match="valueMissing">Enter an email.</FieldError>
              <FieldError match="typeMismatch">
                That does not look like an email address.
              </FieldError>
            </Field>
            <Field name="plan">
              <FieldLabel>Plan</FieldLabel>
              <Select defaultValue={customer.plan} items={PLANS}>
                <SelectTrigger />
                <SelectContent>
                  <SelectItem value="free">Free</SelectItem>
                  <SelectItem value="pro">Pro</SelectItem>
                  <SelectItem value="business">Business</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <DialogFooter>
              <DialogClose render={<Button variant="ghost">Cancel</Button>} />
              <Button type="submit">Save changes</Button>
            </DialogFooter>
          </Form>
        </DialogContent>
      </Dialog>
    </main>
  );
}

/** The identifier with a button that copies it, and says whether it did. */
function CustomerId({ id }: { id: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = window.setTimeout(() => setState("idle"), 2000);
    return () => window.clearTimeout(timer);
  }, [state]);

  return (
    <span className="flex flex-wrap items-center gap-2">
      <code className="font-mono text-(length:--ui-text-xs)">{id}</code>
      <Button
        variant="ghost"
        size="sm"
        className="h-auto px-1.5 py-0.5"
        onClick={() => {
          // Refused outside a secure context or without permission: say so.
          navigator.clipboard.writeText(id).then(
            () => setState("copied"),
            () => setState("failed"),
          );
        }}
      >
        Copy
      </Button>
      <span role="status" className="text-(length:--ui-text-xs) text-fg-muted">
        {state === "copied"
          ? "Copied"
          : state === "failed"
            ? "Copy failed"
            : ""}
      </span>
    </span>
  );
}
