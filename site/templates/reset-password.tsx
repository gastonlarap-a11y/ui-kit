import {
  Alert,
  AlertDescription,
  AlertTitle,
  Button,
  buttonVariants,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Field,
  FieldError,
  FieldLabel,
  Form,
  Input,
  Skeleton,
} from "@galarap/ui";
import { useEffect, useState } from "react";

import { LogoGlyph } from "../glyphs.js";

/* Stand-in for your auth API: checking the link, then saving the password. */
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/* This card is the whole page, so its title is the page's `h1`, a step larger. */
const TITLE =
  "text-(length:--ui-text-lg)/(--ui-text-lg--line-height) font-semibold tracking-(--ui-text-lg--letter-spacing)";

/** What the password has to satisfy, each rule checked as it is typed. */
const RULES = [
  {
    id: "length",
    label: "At least 8 characters",
    test: (p: string) => p.length >= 8,
  },
  { id: "digit", label: "A number", test: (p: string) => /\d/.test(p) },
  {
    id: "case",
    label: "An upper and a lower case letter",
    test: (p: string) => /[a-z]/.test(p) && /[A-Z]/.test(p),
  },
] as const;

type Step = "checking" | "form" | "expired" | "done";

/**
 * Choose a new password from the link in the email. The link is checked first, and one
 * that has expired says so and offers a new one; the form states its rules and marks
 * each as it is met, shows the password on request, and refuses two that differ.
 */
export function ResetPasswordPage({
  linkExpired = false,
  signInHref = "#sign-in",
  forgotHref = "#forgot-password",
}: {
  /** What your API answered about the token in the address. */
  linkExpired?: boolean;
  signInHref?: string;
  forgotHref?: string;
}) {
  const [step, setStep] = useState<Step>("checking");

  useEffect(() => {
    let current = true;
    void wait(400).then(() => {
      if (current) setStep(linkExpired ? "expired" : "form");
    });
    return () => {
      current = false;
    };
  }, [linkExpired]);

  return (
    <div className="relative grid min-h-dvh place-items-center overflow-hidden bg-canvas px-4 py-12">
      {/* Decorative wash in the brand colour, behind everything. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(ellipse_at_top,var(--ui-accent)_0%,transparent_70%)] opacity-15"
      />
      <main className="relative flex w-full max-w-sm flex-col items-center gap-6">
        <LogoGlyph className="size-10 text-accent" />
        <Card className="w-full" aria-busy={step === "checking"}>
          {step === "checking" ? (
            <>
              <CardHeader>
                <CardTitle level={1} className={TITLE}>
                  Checking your link
                </CardTitle>
                <CardDescription>This takes a moment.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <Skeleton className="h-9 w-full" />
                <Skeleton className="h-9 w-full" />
                <Skeleton className="h-9 w-full" />
              </CardContent>
            </>
          ) : step === "expired" ? (
            <>
              <CardHeader>
                <CardTitle level={1} className={TITLE}>
                  This link has expired
                </CardTitle>
                <CardDescription>
                  Reset links work once and for one hour. Ask for a new one and
                  use it straight away.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <a
                  href={forgotHref}
                  className={buttonVariants({ className: "w-full" })}
                >
                  Request a new link
                </a>
              </CardContent>
            </>
          ) : step === "form" ? (
            <PasswordForm onSaved={() => setStep("done")} />
          ) : (
            <>
              <CardHeader>
                <CardTitle level={1} className={TITLE}>
                  Password updated
                </CardTitle>
                <CardDescription>
                  You have been signed out everywhere else. Sign in with the new
                  password.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <a
                  href={signInHref}
                  className={buttonVariants({ className: "w-full" })}
                >
                  Continue to sign in
                </a>
              </CardContent>
            </>
          )}
        </Card>
      </main>
    </div>
  );
}

function PasswordForm({ onSaved }: { onSaved: () => void }) {
  const [password, setPassword] = useState("");
  const [shown, setShown] = useState(false);
  const [pending, setPending] = useState(false);
  const [mismatch, setMismatch] = useState(false);
  const unmet = RULES.filter((rule) => !rule.test(password));

  async function submit(values: Record<string, unknown>) {
    if (unmet.length > 0) return;
    if (values.confirmation !== password) {
      setMismatch(true);
      return;
    }
    setMismatch(false);
    setPending(true);
    await wait(400);
    setPending(false);
    onSaved();
  }

  return (
    <>
      <CardHeader>
        <CardTitle level={1} className={TITLE}>
          Choose a new password
        </CardTitle>
        <CardDescription>
          It replaces the old one on every device.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form
          className="flex flex-col gap-4"
          onFormSubmit={(values) => void submit(values)}
        >
          {mismatch ? (
            <Alert variant="danger">
              <AlertTitle>The two passwords differ</AlertTitle>
              <AlertDescription>
                Type the same password in both fields.
              </AlertDescription>
            </Alert>
          ) : null}
          <Field name="password">
            <div className="flex items-baseline justify-between">
              <FieldLabel>New password</FieldLabel>
              <Button
                variant="ghost"
                size="sm"
                aria-pressed={shown}
                className="-my-1 h-auto px-1 py-0.5 text-fg-muted"
                onClick={() => setShown(!shown)}
              >
                {shown ? "Hide" : "Show"}
              </Button>
            </div>
            <Input
              type={shown ? "text" : "password"}
              autoComplete="new-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              aria-describedby="password-rules"
            />
            <FieldError match="valueMissing">Choose a password.</FieldError>
          </Field>
          <ul
            id="password-rules"
            className="flex flex-col gap-1 text-(length:--ui-text-sm)/(--ui-text-sm--line-height)"
          >
            {RULES.map((rule) => {
              const met = rule.test(password);
              return (
                <li
                  key={rule.id}
                  data-met={met}
                  className={met ? "text-success" : "text-fg-muted"}
                >
                  {/* The mark says it without the colour, and the words say it
                      without the mark. */}
                  <span aria-hidden>{met ? "✓" : "○"} </span>
                  {rule.label}
                  <span className="sr-only">{met ? ": met" : ": not met"}</span>
                </li>
              );
            })}
          </ul>
          <Field name="confirmation">
            <FieldLabel>Repeat the password</FieldLabel>
            <Input
              type={shown ? "text" : "password"}
              autoComplete="new-password"
              required
            />
            <FieldError match="valueMissing">
              Type the password again.
            </FieldError>
          </Field>
          <Button
            type="submit"
            loading={pending}
            disabled={password.length > 0 && unmet.length > 0}
            className="w-full"
          >
            Save password
          </Button>
        </Form>
      </CardContent>
    </>
  );
}
