import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  Field,
  FieldDescription,
  FieldLabel,
  Input,
  PageHeader,
  PageHeaderContent,
  PageHeaderDescription,
  PageHeaderTitle,
  Radio,
  RadioGroup,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  Separator,
  Switch,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
  Textarea,
  ToastProvider,
  useToast,
} from "@galarap/ui";
import { useState, type ReactNode } from "react";

/* Without `items` the trigger would show the stored value, `utc`, not its label. */
const TIME_ZONES = {
  utc: "UTC",
  "america-santiago": "America/Santiago",
  "europe-madrid": "Europe/Madrid",
};

/**
 * Account settings in tabs and cards. Nothing saves until you say so: the first change
 * brings up a bar to save or discard, and saving confirms with a toast.
 */
export function SettingsPage() {
  return (
    <ToastProvider>
      <Settings />
    </ToastProvider>
  );
}

function Settings() {
  const toast = useToast();
  const [dirty, setDirty] = useState(false);
  /* Discarding remounts the form, which puts every control back to its default. */
  const [revision, setRevision] = useState(0);
  const touch = () => setDirty(true);

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 pt-10 pb-32 md:px-6">
      <PageHeader>
        <PageHeaderContent>
          <PageHeaderTitle>Settings</PageHeaderTitle>
          <PageHeaderDescription>
            Manage your profile, how the app looks, and what we email you about.
          </PageHeaderDescription>
        </PageHeaderContent>
      </PageHeader>

      <Tabs key={revision} defaultValue="general">
        <TabsList>
          <TabsTab value="general">General</TabsTab>
          <TabsTab value="notifications">Notifications</TabsTab>
        </TabsList>

        <TabsPanel value="general" className="flex flex-col gap-6 pt-6">
          <Section
            title="Profile"
            description="How other people in your workspace see you."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field name="name">
                <FieldLabel>Full name</FieldLabel>
                <Input defaultValue="Ada Lovelace" onChange={touch} />
              </Field>
              <Field name="email">
                <FieldLabel>Email</FieldLabel>
                <Input
                  type="email"
                  defaultValue="ada@example.com"
                  onChange={touch}
                />
              </Field>
            </div>
            <Field name="bio">
              <FieldLabel>Bio</FieldLabel>
              <Textarea
                rows={3}
                placeholder="A sentence or two about you."
                onChange={touch}
              />
              <FieldDescription>Shown on your public profile.</FieldDescription>
            </Field>
            <Field name="timezone" className="sm:max-w-xs">
              <FieldLabel>Time zone</FieldLabel>
              <Select
                defaultValue="utc"
                items={TIME_ZONES}
                onValueChange={touch}
              >
                <SelectTrigger />
                <SelectContent>
                  <SelectItem value="utc">UTC</SelectItem>
                  <SelectItem value="america-santiago">
                    America/Santiago
                  </SelectItem>
                  <SelectItem value="europe-madrid">Europe/Madrid</SelectItem>
                </SelectContent>
              </Select>
            </Field>
          </Section>

          <Section
            title="Appearance"
            description="Applies on this device only."
          >
            <RadioGroup
              name="theme"
              defaultValue="system"
              onValueChange={touch}
              aria-label="Theme"
              className="grid gap-3 sm:grid-cols-3"
            >
              {(["light", "dark", "system"] as const).map((theme) => (
                <label
                  key={theme}
                  className="flex items-center gap-3 rounded-(--ui-radius-md) border border-border p-3 text-(length:--ui-text-sm) capitalize has-data-checked:border-accent"
                >
                  <Radio value={theme} />
                  {theme}
                </label>
              ))}
            </RadioGroup>
          </Section>
        </TabsPanel>

        <TabsPanel value="notifications" className="pt-6">
          <Section
            title="Email"
            description="We never send marketing without asking."
          >
            <div className="flex flex-col">
              <Toggle
                name="mentions"
                label="Mentions"
                hint="Someone @mentions you in a comment."
                defaultChecked
                onChange={touch}
              />
              <Separator />
              <Toggle
                name="digest"
                label="Weekly digest"
                hint="A summary of your workspace every Monday."
                onChange={touch}
              />
              <Separator />
              <Toggle
                name="product"
                label="Product updates"
                hint="New features, at most once a month."
                onChange={touch}
              />
            </div>
          </Section>
        </TabsPanel>
      </Tabs>

      {dirty ? (
        <div className="fixed inset-x-0 bottom-0 z-20 p-4">
          <div
            role="region"
            aria-label="Unsaved changes"
            className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 rounded-(--ui-radius-lg) border border-border bg-surface-overlay p-3 ps-4 shadow-(--ui-shadow-lg)"
          >
            <p className="text-(length:--ui-text-sm) text-fg">
              You have unsaved changes.
            </p>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                onClick={() => {
                  setDirty(false);
                  setRevision((r) => r + 1);
                }}
              >
                Discard
              </Button>
              <Button
                onClick={() => {
                  setDirty(false);
                  toast.add({ title: "Settings saved" });
                }}
              >
                Save changes
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <Card>
      <CardHeader>
        {/* `CardTitle` is an `h3`; under the page's `h1` a section title is an `h2`. */}
        <h2 className="text-(length:--ui-text-base) leading-none font-semibold">
          {title}
        </h2>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">{children}</CardContent>
    </Card>
  );
}

function Toggle({
  name,
  label,
  hint,
  defaultChecked,
  onChange,
}: {
  name: string;
  label: string;
  hint: string;
  defaultChecked?: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex items-center justify-between gap-4 py-3">
      <span className="flex flex-col gap-0.5">
        <span className="text-(length:--ui-text-sm) font-medium">{label}</span>
        <span className="text-(length:--ui-text-sm) text-fg-muted">{hint}</span>
      </span>
      <Switch
        name={name}
        defaultChecked={defaultChecked}
        onCheckedChange={onChange}
      />
    </label>
  );
}
