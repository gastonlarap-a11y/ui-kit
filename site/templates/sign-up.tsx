import {
  Alert,
  AlertDescription,
  AlertTitle,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Code,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Form,
  Input,
} from "@galarap/ui";
import { useEffect, useState } from "react";

import { LogoGlyph } from "../glyphs.js";

/* Stand-ins for your auth API. Any address works except the one below, which is taken. */
const TAKEN_EMAIL = "taken@example.com";
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/* This card is the whole page, so its title is the page's `h1`, a step larger. */
const TITLE =
  "text-(length:--ui-text-lg)/(--ui-text-lg--line-height) font-semibold tracking-(--ui-text-lg--letter-spacing)";

const LINK =
  "font-medium text-accent underline-offset-4 hover:underline rounded-(--ui-radius-sm) outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid";

/**
 * Create an account: name, email, a password with its rule stated up front, and the
 * terms. Every state is here — the fields' own validation, a request in flight, an
 * address that is already registered, and the "check your inbox" step with a way to
 * resend the message or start over.
 */
export function SignUpPage({
  signInHref = "#sign-in",
  termsHref = "#terms",
}: {
  /** Where "Sign in" leads. Point it at your own route. */
  signInHref?: string;
  termsHref?: string;
}) {
  const [sentTo, setSentTo] = useState<string | null>(null);

  return (
    <div className="relative grid min-h-dvh place-items-center overflow-hidden bg-canvas px-4 py-12">
      {/* Decorative wash in the brand colour, behind everything. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(ellipse_at_top,var(--ui-accent)_0%,transparent_70%)] opacity-15"
      />
      <main className="relative flex w-full max-w-sm flex-col items-center gap-6">
        <LogoGlyph className="size-10 text-accent" />
        <Card className="w-full">
          {sentTo === null ? (
            <DetailsStep termsHref={termsHref} onCreated={setSentTo} />
          ) : (
            <InboxStep email={sentTo} onStartOver={() => setSentTo(null)} />
          )}
        </Card>
        <p className="text-(length:--ui-text-sm) text-fg-muted">
          Already have an account?{" "}
          <a href={signInHref} className={LINK}>
            Sign in
          </a>
        </p>
      </main>
    </div>
  );
}

function DetailsStep({
  termsHref,
  onCreated,
}: {
  termsHref: string;
  onCreated: (email: string) => void;
}) {
  const [pending, setPending] = useState(false);
  const [taken, setTaken] = useState<string | null>(null);

  async function submit(values: Record<string, unknown>) {
    const email = String(values.email).trim().toLowerCase();
    setPending(true);
    setTaken(null);
    await wait(400);
    setPending(false);
    if (email === TAKEN_EMAIL) setTaken(email);
    else onCreated(email);
  }

  return (
    <>
      <CardHeader>
        <CardTitle level={1} className={TITLE}>
          Create your account
        </CardTitle>
        <CardDescription>
          Free for 14 days, no card needed. Try <Code>{TAKEN_EMAIL}</Code> to
          see an address that is already registered.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form
          className="flex flex-col gap-4"
          onFormSubmit={(values) => void submit(values)}
        >
          {taken ? (
            <Alert variant="danger">
              <AlertTitle>That email already has an account</AlertTitle>
              <AlertDescription>
                Sign in with {taken}, or use a different address.
              </AlertDescription>
            </Alert>
          ) : null}
          <Field name="name">
            <FieldLabel>Full name</FieldLabel>
            <Input autoComplete="name" required />
            <FieldError match="valueMissing">Enter your name.</FieldError>
          </Field>
          <Field name="email">
            <FieldLabel>Work email</FieldLabel>
            <Input
              type="email"
              autoComplete="email"
              required
              placeholder="you@company.com"
            />
            <FieldError match="valueMissing">Enter your email.</FieldError>
            <FieldError match="typeMismatch">
              That does not look like an email address.
            </FieldError>
          </Field>
          <Field
            name="password"
            /* Checked here rather than with `minLength`: a browser only reports
               `tooShort` for what was typed by hand, not for a pasted or filled value. */
            validate={(value) =>
              typeof value !== "string" || value.length < 8
                ? "Use at least 8 characters."
                : null
            }
          >
            <FieldLabel>Password</FieldLabel>
            <Input
              type="password"
              revealable
              autoComplete="new-password"
              required
            />
            <FieldDescription>At least 8 characters.</FieldDescription>
            <FieldError match="valueMissing">Choose a password.</FieldError>
            <FieldError match="customError" />
          </Field>
          <Field name="terms">
            <FieldLabel className="flex items-start gap-2 font-normal">
              <Checkbox required className="mt-0.5" />
              <span>
                I agree to the{" "}
                {/* In a new tab: reading the terms must not cost what was typed. */}
                <a
                  href={termsHref}
                  target="_blank"
                  rel="noreferrer"
                  className={LINK}
                >
                  terms of service
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </span>
            </FieldLabel>
            <FieldError match="valueMissing">
              Accept the terms to continue.
            </FieldError>
          </Field>
          <Button type="submit" loading={pending} className="w-full">
            Create account
          </Button>
        </Form>
      </CardContent>
    </>
  );
}

function InboxStep({
  email,
  onStartOver,
}: {
  email: string;
  onStartOver: () => void;
}) {
  const [sending, setSending] = useState(false);
  const [resent, setResent] = useState(0);
  /* A resend that can be pressed again at once is how an inbox gets flooded. */
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown === 0) return;
    const timer = window.setTimeout(() => setCooldown(cooldown - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  async function resend() {
    setSending(true);
    await wait(400);
    setSending(false);
    setResent((count) => count + 1);
    setCooldown(30);
  }

  return (
    <>
      <CardHeader>
        <CardTitle level={1} className={TITLE}>
          Check your inbox
        </CardTitle>
        <CardDescription>
          We sent a confirmation link to {email}. It is valid for 24 hours.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <p
          role="status"
          className="text-(length:--ui-text-sm) text-fg-muted empty:hidden"
        >
          {resent > 0
            ? `Sent again${resent > 1 ? ` (${resent} times)` : ""}. Look in spam too.`
            : ""}
        </p>
        <Button
          variant="outline"
          loading={sending}
          disabled={cooldown > 0}
          onClick={() => void resend()}
        >
          {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend email"}
        </Button>
        <Button variant="ghost" onClick={onStartOver}>
          Use a different email
        </Button>
      </CardContent>
    </>
  );
}
