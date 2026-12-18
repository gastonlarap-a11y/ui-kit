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
  Code,
  Field,
  FieldError,
  FieldLabel,
  Form,
  Input,
} from "@galarap/ui";
import { useState } from "react";

import { LogoGlyph } from "../glyphs.js";

/* Stand-ins for your auth API. Any address "works"; the one below makes the request fail. */
const FAILING_EMAIL = "offline@example.com";
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/* This card is the whole page, so its title is the page's `h1`, a step larger. */
const TITLE =
  "text-(length:--ui-text-lg)/(--ui-text-lg--line-height) font-semibold tracking-(--ui-text-lg--letter-spacing)";

const LINK =
  "font-medium text-accent underline-offset-4 hover:underline rounded-(--ui-radius-sm) outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid";

/**
 * Ask for a link to reset a password. The answer is the same whether or not the address
 * has an account, so the page cannot be used to find out who is registered; what it
 * does report is a request that never reached the server, with a way to try again.
 */
export function ForgotPasswordPage({
  signInHref = "#sign-in",
  resetHref = "#reset-password",
}: {
  /** Where "Back to sign in" leads. Point it at your own route. */
  signInHref?: string;
  /** Stands in for the link in the email, so the next page is one click away here. */
  resetHref?: string;
}) {
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  async function submit(values: Record<string, unknown>) {
    const email = String(values.email).trim().toLowerCase();
    setPending(true);
    setFailed(false);
    await wait(400);
    setPending(false);
    if (email === FAILING_EMAIL) setFailed(true);
    else setSentTo(email);
  }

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
            <>
              <CardHeader>
                <CardTitle level={1} className={TITLE}>
                  Reset your password
                </CardTitle>
                <CardDescription>
                  Enter the email you signed up with and we will send you a
                  link. Try <Code>{FAILING_EMAIL}</Code> to see a request fail.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form
                  className="flex flex-col gap-4"
                  onFormSubmit={(values) => void submit(values)}
                >
                  {failed ? (
                    <Alert variant="danger">
                      <AlertTitle>We could not send the email</AlertTitle>
                      <AlertDescription>
                        The request did not go through. Check your connection
                        and try again.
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
                    <FieldError match="valueMissing">
                      Enter your email.
                    </FieldError>
                    <FieldError match="typeMismatch">
                      That does not look like an email address.
                    </FieldError>
                  </Field>
                  <Button type="submit" loading={pending} className="w-full">
                    {failed ? "Try again" : "Send reset link"}
                  </Button>
                </Form>
              </CardContent>
            </>
          ) : (
            <>
              <CardHeader>
                <CardTitle level={1} className={TITLE}>
                  Check your inbox
                </CardTitle>
                <CardDescription>
                  If {sentTo} has an account, a link to choose a new password is
                  on its way. It is valid for one hour.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <a href={resetHref} className={buttonVariants()}>
                  Open the link from the email
                </a>
                <Button variant="ghost" onClick={() => setSentTo(null)}>
                  Use a different email
                </Button>
              </CardContent>
            </>
          )}
        </Card>
        <p className="text-(length:--ui-text-sm) text-fg-muted">
          Remembered it?{" "}
          <a href={signInHref} className={LINK}>
            Back to sign in
          </a>
        </p>
      </main>
    </div>
  );
}
