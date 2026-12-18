import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  BarChart,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
  EmptyState,
  EmptyStateDescription,
  EmptyStateTitle,
  Field,
  FieldError,
  FieldLabel,
  Form,
  Input,
  PageHeader,
  PageHeaderContent,
  PageHeaderDescription,
  PageHeaderTitle,
  Progress,
  Radio,
  RadioGroup,
  Skeleton,
  Stat,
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
  ToastProvider,
  Toggle,
  ToggleGroup,
  useConfirm,
  useToast,
} from "@galarap/ui";
import { useEffect, useState } from "react";

/* Stand-in for your billing API. */
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

type Interval = "monthly" | "yearly";

/** Prices in whole dollars per month; a year is billed as ten months. */
const PLANS = [
  {
    id: "free",
    name: "Free",
    monthly: 0,
    summary: "For trying things out.",
    seats: 3,
    storage: 5,
    features: ["3 seats", "5 GB of storage", "Community support"],
  },
  {
    id: "pro",
    name: "Pro",
    monthly: 24,
    summary: "For a team that ships every week.",
    seats: 20,
    storage: 50,
    features: ["20 seats", "50 GB of storage", "Email support in one day"],
  },
  {
    id: "business",
    name: "Business",
    monthly: 60,
    summary: "For several teams and their auditors.",
    seats: 100,
    storage: 500,
    features: ["100 seats", "500 GB of storage", "Single sign-on, audit log"],
  },
] as const;
type PlanId = (typeof PLANS)[number]["id"];

/* What the team uses today. A plan too small for it cannot be chosen. */
const USAGE = { seats: 12, storage: 34 };

/* Nothing was charged before the first invoice below: the step is the day they upgraded. */
const SPEND = [
  { label: "Oct", amount: 0 },
  { label: "Nov", amount: 0 },
  { label: "Dec", amount: 0 },
  { label: "Jan", amount: 24 },
  { label: "Feb", amount: 24 },
  { label: "Mar", amount: 24 },
];

/**
 * Stand-ins for your payment provider's card form. Never collect a card number in a
 * form of your own: render the provider's element in this dialog instead.
 */
const CARDS = [
  { id: "visa", label: "Visa ending in 4242", expires: "08/2028" },
  { id: "mastercard", label: "Mastercard ending in 5555", expires: "11/2027" },
  { id: "declined", label: "Visa ending in 0002", expires: "01/2027" },
] as const;
type CardId = (typeof CARDS)[number]["id"];
const DECLINED: CardId = "declined";

interface Invoice {
  number: string;
  date: string;
  amount: number;
  status: "paid" | "open";
}

const INVOICES: readonly Invoice[] = [
  { number: "1042", date: "2026-03-01", amount: 24, status: "open" },
  { number: "1041", date: "2026-02-01", amount: 24, status: "paid" },
  { number: "1040", date: "2026-01-01", amount: 24, status: "paid" },
];

interface Details {
  company: string;
  email: string;
  taxId: string;
}

const money = new Intl.NumberFormat("en", {
  style: "currency",
  currency: "USD",
});
const date = new Intl.DateTimeFormat("en", {
  dateStyle: "long",
  timeZone: "UTC",
});

const price = (monthly: number, interval: Interval) =>
  interval === "yearly" ? monthly * 10 : monthly;

/**
 * The plan a team is on, what it uses of it, how it pays and what it has been charged.
 *
 * Plans are compared by month or by year; an upgrade applies at once, a downgrade asks
 * first, and a plan too small for what the team uses says why it cannot be chosen. The
 * card is replaced from a dialog and a declined one says so. Every invoice downloads.
 */
export function BillingPage({
  loadFails = false,
  initialInvoices = INVOICES,
}: {
  /** Makes the first load fail, to show the error state. The retry succeeds. */
  loadFails?: boolean;
  initialInvoices?: readonly Invoice[];
}) {
  return (
    <ToastProvider>
      <ConfirmProvider>
        <Billing loadFails={loadFails} invoices={initialInvoices} />
      </ConfirmProvider>
    </ToastProvider>
  );
}

function Billing({
  loadFails,
  invoices,
}: {
  loadFails: boolean;
  invoices: readonly Invoice[];
}) {
  const [load, setLoad] = useState<"loading" | "failed" | "ready">("loading");
  const [attempt, setAttempt] = useState(0);
  const [planId, setPlanId] = useState<PlanId>("pro");
  const [billed, setBilled] = useState<Interval>("monthly");
  const [shown, setShown] = useState<Interval>("monthly");
  const [card, setCard] = useState<CardId>("visa");
  const [details, setDetails] = useState<Details>({
    company: "Analytical Engines Ltd",
    email: "billing@analytical.example",
    taxId: "GB123456789",
  });
  const [dialog, setDialog] = useState<"card" | "details" | null>(null);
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

  if (load === "loading") {
    return (
      <main
        aria-busy
        className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-10 md:px-6"
      >
        <h1 className="sr-only">Loading billing</h1>
        <Skeleton className="h-9 w-56" />
        <Skeleton className="h-40" />
        <div className="grid gap-4 md:grid-cols-3">
          <Skeleton className="h-64" />
          <Skeleton className="h-64" />
          <Skeleton className="h-64" />
        </div>
      </main>
    );
  }

  if (load === "failed") {
    return (
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-10 md:px-6">
        <h1 className="sr-only">Billing</h1>
        <Alert variant="danger">
          <AlertTitle>We could not load your billing</AlertTitle>
          <AlertDescription>
            The request did not go through. You have not been charged.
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

  const plan = PLANS.find((candidate) => candidate.id === planId) ?? PLANS[0];
  const rank = (id: PlanId) => PLANS.findIndex((other) => other.id === id);
  const activeCard = CARDS.find((option) => option.id === card) ?? CARDS[0];

  async function choose(next: (typeof PLANS)[number]) {
    const downgrade = rank(next.id) < rank(planId);
    if (downgrade) {
      const ok = await confirm({
        title: `Downgrade to ${next.name}?`,
        description: `You keep ${plan.name} until the end of the period you paid for, then move to ${next.seats} seats and ${next.storage} GB.`,
        confirmLabel: `Downgrade to ${next.name}`,
        destructive: true,
      });
      if (!ok) return;
    }
    setPlanId(next.id);
    setBilled(shown);
    toast.add({ title: `You are on ${next.name} now` });
  }

  function download(invoice: Invoice) {
    const file = `invoice-${invoice.number}.txt`;
    const text = [
      `Invoice #${invoice.number}`,
      `Billed to: ${details.company} (${details.taxId})`,
      `Date: ${date.format(new Date(invoice.date))}`,
      `Amount: ${money.format(invoice.amount)}`,
      `Status: ${invoice.status}`,
    ].join("\n");
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = file;
    link.click();
    URL.revokeObjectURL(url);
    toast.add({ title: `Downloaded ${file}` });
  }

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-10 md:px-6">
      <PageHeader>
        <PageHeaderContent>
          <PageHeaderTitle>Billing</PageHeaderTitle>
          <PageHeaderDescription>
            Your plan, what you use of it, and what you have been charged.
          </PageHeaderDescription>
        </PageHeaderContent>
      </PageHeader>

      <Card>
        <CardHeader>
          <CardTitle level={2}>Current plan</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-2 [&>*]:min-w-0">
          <Stat>
            <StatLabel>Plan</StatLabel>
            <StatValue data-slot="current-plan">{plan.name}</StatValue>
            <StatDescription>
              {plan.monthly === 0
                ? "No charge."
                : `${money.format(price(plan.monthly, billed))} per ${billed === "yearly" ? "year" : "month"}, renews on ${date.format(new Date("2026-04-01"))}.`}
            </StatDescription>
          </Stat>
          <div className="flex flex-col gap-4">
            <Progress
              label={`Seats: ${USAGE.seats} of ${plan.seats}`}
              value={USAGE.seats}
              max={plan.seats}
            />
            <Progress
              label={`Storage: ${USAGE.storage} GB of ${plan.storage} GB`}
              value={USAGE.storage}
              max={plan.storage}
            />
          </div>
        </CardContent>
      </Card>

      <section aria-labelledby="plans-heading" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2
            id="plans-heading"
            className="text-(length:--ui-text-lg)/(--ui-text-lg--line-height) font-semibold text-fg"
          >
            Plans
          </h2>
          <ToggleGroup
            aria-label="Billing period"
            value={[shown]}
            onValueChange={(next: unknown[]) => {
              // One of the two is always chosen: pressing the active one keeps it.
              if (next[0] === "monthly" || next[0] === "yearly") {
                setShown(next[0]);
              }
            }}
          >
            <Toggle value="monthly" size="sm" className="w-auto px-3">
              Monthly
            </Toggle>
            <Toggle value="yearly" size="sm" className="w-auto px-3">
              Yearly, 2 months free
            </Toggle>
          </ToggleGroup>
        </div>
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {PLANS.map((option) => {
            const current = option.id === planId && shown === billed;
            const tooSmall =
              option.seats < USAGE.seats || option.storage < USAGE.storage;
            const reason = `${option.id}-reason`;
            return (
              <li key={option.id}>
                <Card
                  className="h-full"
                  aria-label={`${option.name} plan`}
                  role="group"
                >
                  <CardHeader>
                    <CardTitle
                      level={3}
                      className="flex flex-wrap items-center gap-2"
                    >
                      {option.name}
                      {option.id === planId ? (
                        <Badge appearance="soft" variant="accent">
                          Current
                        </Badge>
                      ) : null}
                    </CardTitle>
                    <CardDescription>{option.summary}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col gap-4">
                    <p className="text-fg">
                      <span className="text-(length:--ui-text-2xl)/(--ui-text-2xl--line-height) font-semibold tabular-nums">
                        {money.format(price(option.monthly, shown))}
                      </span>{" "}
                      <span className="text-fg-muted">
                        per {shown === "yearly" ? "year" : "month"}
                      </span>
                    </p>
                    <ul className="flex flex-col gap-1 text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg-muted">
                      {option.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter className="flex-col items-stretch gap-2">
                    <Button
                      variant={
                        !current && !tooSmall && rank(option.id) > rank(planId)
                          ? "solid"
                          : "outline"
                      }
                      disabled={current || tooSmall}
                      aria-describedby={tooSmall ? reason : undefined}
                      onClick={() => void choose(option)}
                    >
                      {current
                        ? "Your plan"
                        : option.id === planId
                          ? `Switch to ${shown} billing`
                          : rank(option.id) > rank(planId)
                            ? `Upgrade to ${option.name}`
                            : `Downgrade to ${option.name}`}
                    </Button>
                    {tooSmall ? (
                      <p
                        id={reason}
                        className="text-(length:--ui-text-xs)/(--ui-text-xs--line-height) text-fg-muted"
                      >
                        You use {USAGE.seats} seats and {USAGE.storage} GB. Free
                        some up to move here.
                      </p>
                    ) : null}
                  </CardFooter>
                </Card>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 [&>*]:min-w-0">
        <Card>
          <CardHeader>
            <CardTitle level={2}>Payment method</CardTitle>
            <CardDescription>Charged on every renewal.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="font-medium text-fg" data-slot="payment-method">
              {activeCard.label}
            </p>
            <p className="text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg-muted">
              Expires {activeCard.expires}
            </p>
          </CardContent>
          <CardFooter>
            <Button variant="outline" onClick={() => setDialog("card")}>
              Replace card
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle level={2}>Billing details</CardTitle>
            <CardDescription>Printed on every invoice.</CardDescription>
          </CardHeader>
          <CardContent>
            <DescriptionList aria-label="Billing details">
              <DescriptionListItem>
                <DescriptionListTerm>Company</DescriptionListTerm>
                <DescriptionListDetails>
                  {details.company}
                </DescriptionListDetails>
              </DescriptionListItem>
              <DescriptionListItem>
                <DescriptionListTerm>Invoices go to</DescriptionListTerm>
                <DescriptionListDetails>{details.email}</DescriptionListDetails>
              </DescriptionListItem>
              <DescriptionListItem>
                <DescriptionListTerm>Tax ID</DescriptionListTerm>
                <DescriptionListDetails>{details.taxId}</DescriptionListDetails>
              </DescriptionListItem>
            </DescriptionList>
          </CardContent>
          <CardFooter>
            <Button variant="outline" onClick={() => setDialog("details")}>
              Edit details
            </Button>
          </CardFooter>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle level={2}>Spend</CardTitle>
          <CardDescription>
            What you were charged, month by month.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <BarChart
            aria-label="Charges per month, last 6 months"
            categories={SPEND.map((month) => month.label)}
            series={[
              { name: "Charged", data: SPEND.map((month) => month.amount) },
            ]}
            formatValue={(value) => money.format(value)}
            formatTick={(value) => "$" + value}
            categoryLabel="Month"
            height={160}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle level={2}>Invoices</CardTitle>
        </CardHeader>
        <CardContent>
          {invoices.length === 0 ? (
            <EmptyState className="py-4">
              <EmptyStateTitle level={3}>No invoices yet</EmptyStateTitle>
              <EmptyStateDescription>
                The first one appears here when your first paid period starts.
              </EmptyStateDescription>
            </EmptyState>
          ) : (
            <Table
              containerProps={{
                tabIndex: 0,
                role: "region",
                "aria-label": "Invoices",
              }}
            >
              <TableCaption className="sr-only">Invoices</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-end">Amount</TableHead>
                  <TableHead>
                    <span className="sr-only">Download</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoices.map((invoice) => (
                  <TableRow key={invoice.number}>
                    <TableHead scope="row" className="text-fg">
                      #{invoice.number}
                    </TableHead>
                    <TableCell className="whitespace-nowrap">
                      <time dateTime={invoice.date}>
                        {date.format(new Date(invoice.date))}
                      </time>
                    </TableCell>
                    <TableCell>
                      <Badge
                        appearance="soft"
                        variant={
                          invoice.status === "paid" ? "success" : "warning"
                        }
                      >
                        {invoice.status === "paid" ? "Paid" : "Open"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-end tabular-nums">
                      {money.format(invoice.amount)}
                    </TableCell>
                    <TableCell className="text-end">
                      <Button
                        variant="ghost"
                        size="sm"
                        aria-label={`Download invoice #${invoice.number}`}
                        onClick={() => download(invoice)}
                      >
                        Download
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <CardDialog
        open={dialog === "card"}
        current={card}
        onClose={() => setDialog(null)}
        onReplaced={(next) => {
          setCard(next);
          setDialog(null);
          toast.add({ title: "Payment method replaced" });
        }}
      />

      <Dialog
        open={dialog === "details"}
        onOpenChange={(open) => {
          if (!open) setDialog(null);
        }}
      >
        <DialogContent>
          <DialogCloseButton />
          <DialogHeader>
            <DialogTitle>Edit billing details</DialogTitle>
            <DialogDescription>
              They apply from the next invoice; past ones do not change.
            </DialogDescription>
          </DialogHeader>
          <Form
            className="flex flex-col gap-4"
            onFormSubmit={(values) => {
              setDetails({
                company: String(values.company).trim(),
                email: String(values.email).trim(),
                taxId: String(values.taxId).trim(),
              });
              setDialog(null);
              toast.add({ title: "Billing details saved" });
            }}
          >
            <Field name="company">
              <FieldLabel>Company</FieldLabel>
              <Input required defaultValue={details.company} />
              <FieldError match="valueMissing">
                Enter the company name.
              </FieldError>
            </Field>
            <Field name="email">
              <FieldLabel>Invoices go to</FieldLabel>
              <Input type="email" required defaultValue={details.email} />
              <FieldError match="valueMissing">Enter an email.</FieldError>
              <FieldError match="typeMismatch">
                That does not look like an email address.
              </FieldError>
            </Field>
            <Field name="taxId">
              <FieldLabel>Tax ID</FieldLabel>
              <Input defaultValue={details.taxId} />
            </Field>
            <DialogFooter>
              <DialogClose render={<Button variant="ghost">Cancel</Button>} />
              <Button type="submit">Save details</Button>
            </DialogFooter>
          </Form>
        </DialogContent>
      </Dialog>
    </main>
  );
}

function CardDialog({
  open,
  current,
  onClose,
  onReplaced,
}: {
  open: boolean;
  current: CardId;
  onClose: () => void;
  onReplaced: (card: CardId) => void;
}) {
  const [chosen, setChosen] = useState<CardId>(current);
  const [pending, setPending] = useState(false);
  const [declined, setDeclined] = useState(false);

  async function save() {
    setPending(true);
    setDeclined(false);
    await wait(400);
    setPending(false);
    if (chosen === DECLINED) setDeclined(true);
    else onReplaced(chosen);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (next) return;
        setDeclined(false);
        setChosen(current);
        onClose();
      }}
    >
      <DialogContent>
        <DialogCloseButton />
        <DialogHeader>
          <DialogTitle>Replace card</DialogTitle>
          <DialogDescription>
            The new card is charged from the next renewal.
          </DialogDescription>
        </DialogHeader>
        {declined ? (
          <Alert variant="danger">
            <AlertTitle>The card was declined</AlertTitle>
            <AlertDescription>
              Your bank refused it. The card on file has not changed; choose
              another one.
            </AlertDescription>
          </Alert>
        ) : null}
        <RadioGroup
          aria-label="Card"
          value={chosen}
          onValueChange={(value) => {
            const card = CARDS.find((option) => option.id === value);
            if (card) setChosen(card.id);
          }}
        >
          {CARDS.map((option) => (
            <label
              key={option.id}
              className="flex items-center gap-3 text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg"
            >
              <Radio value={option.id} />
              <span>
                {option.label}
                {option.id === DECLINED ? (
                  <span className="text-fg-muted"> (is declined)</span>
                ) : null}
              </span>
            </label>
          ))}
        </RadioGroup>
        <DialogFooter>
          <DialogClose render={<Button variant="ghost">Cancel</Button>} />
          <Button
            loading={pending}
            disabled={chosen === current}
            onClick={() => void save()}
          >
            Use this card
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
