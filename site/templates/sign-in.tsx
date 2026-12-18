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
  Code,
  Field,
  FieldError,
  FieldLabel,
  Form,
  Input,
  OtpField,
  Spinner,
} from "@galarap/ui";
import { useState } from "react";

import { LogoGlyph } from "../glyphs.js";

/* Stand-ins for your auth API. Any email works; the password is the one below. */
const DEMO_PASSWORD = "demo1234";
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

type Step = "credentials" | "code" | "done";

/* This card is the whole page, so its title is the page's `h1`, a step larger. */
const TITLE =
  "text-(length:--ui-text-lg)/(--ui-text-lg--line-height) font-semibold tracking-(--ui-text-lg--letter-spacing)";

/**
 * Sign in with email and password, then a six-digit code. Every state is here: the
 * fields' own validation, a request in flight, a rejected password, the second factor,
 * and success.
 */
export function SignInPage({
  signUpHref = "#sign-up",
  forgotHref = "#forgot-password",
}: {
  /** Where "Create one" and "Forgot password?" lead. Point them at your own routes. */
  signUpHref?: string;
  forgotHref?: string;
}) {
  const [step, setStep] = useState<Step>("credentials");
  const [email, setEmail] = useState("");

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
          {step === "credentials" ? (
            <CredentialsStep
              forgotHref={forgotHref}
              onContinue={(address) => {
                setEmail(address);
                setStep("code");
              }}
            />
          ) : step === "code" ? (
            <CodeStep email={email} onVerified={() => setStep("done")} />
          ) : (
            <DoneStep email={email} />
          )}
        </Card>
        <p className="text-(length:--ui-text-sm) text-fg-muted">
          No account?{" "}
          <a
            href={signUpHref}
            className="font-medium text-accent underline-offset-4 hover:underline"
          >
            Create one
          </a>
        </p>
      </main>
    </div>
  );
}

function CredentialsStep({
  forgotHref,
  onContinue,
}: {
  forgotHref: string;
  onContinue: (email: string) => void;
}) {
  const [pending, setPending] = useState(false);
  const [rejected, setRejected] = useState(false);

  async function submit(values: Record<string, unknown>) {
    setPending(true);
    setRejected(false);
    await wait(400);
    setPending(false);
    if (values.password === DEMO_PASSWORD) onContinue(String(values.email));
    else setRejected(true);
  }

  return (
    <>
      <CardHeader>
        <CardTitle level={1} className={TITLE}>
          Sign in to Acme
        </CardTitle>
        <CardDescription>
          Use any email and the password <Code>{DEMO_PASSWORD}</Code>.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form
          className="flex flex-col gap-4"
          onFormSubmit={(values) => void submit(values)}
        >
          {rejected ? (
            <Alert variant="danger">
              <AlertTitle>Incorrect email or password</AlertTitle>
              <AlertDescription>
                Check both and try again, or reset your password.
              </AlertDescription>
            </Alert>
          ) : null}
          <Field name="email">
            <FieldLabel>Email</FieldLabel>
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
          <Field name="password">
            <div className="flex items-baseline justify-between">
              <FieldLabel>Password</FieldLabel>
              <a
                href={forgotHref}
                className="text-(length:--ui-text-sm) text-fg-muted underline-offset-4 hover:text-fg hover:underline"
              >
                Forgot password?
              </a>
            </div>
            <Input
              type="password"
              revealable
              autoComplete="current-password"
              required
            />
            <FieldError match="valueMissing">Enter your password.</FieldError>
          </Field>
          <Button type="submit" loading={pending} className="w-full">
            Continue
          </Button>
        </Form>
      </CardContent>
    </>
  );
}

function CodeStep({
  email,
  onVerified,
}: {
  email: string;
  onVerified: () => void;
}) {
  const [verifying, setVerifying] = useState(false);

  async function verify() {
    setVerifying(true);
    await wait(400);
    onVerified();
  }

  return (
    <>
      <CardHeader>
        <CardTitle level={1} className={TITLE}>
          Check your authenticator
        </CardTitle>
        <CardDescription>
          Enter the six-digit code for {email}. Any code works here.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <Field name="code">
          <FieldLabel>Verification code</FieldLabel>
          <OtpField
            length={6}
            separatorAfter={[3]}
            disabled={verifying}
            onValueComplete={() => void verify()}
          />
        </Field>
        {verifying ? (
          <p className="flex items-center gap-2 text-(length:--ui-text-sm) text-fg-muted">
            <Spinner size="sm" label="Verifying code" />
            Verifying…
          </p>
        ) : null}
      </CardContent>
    </>
  );
}

function DoneStep({ email }: { email: string }) {
  return (
    <CardHeader>
      <CardTitle level={1} className={TITLE}>
        You are signed in
      </CardTitle>
      <CardDescription>Welcome back, {email}.</CardDescription>
    </CardHeader>
  );
}
