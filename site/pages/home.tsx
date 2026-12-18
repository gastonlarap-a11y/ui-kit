import {
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  buttonVariants,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Input,
  Progress,
  Switch,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
} from "@galarap/ui";
import type { ReactNode } from "react";

import { GUIDES, SITE, TEMPLATES } from "../content.js";
import { CodeBlock } from "../lib/code.js";
import { useMessages, useTranslate } from "../lib/i18n.js";
import { ArrowIcon, GitHubIcon } from "../lib/icons.js";
import { Link } from "../lib/router.js";
import { COMPONENTS } from "../registry.js";
import * as install from "../snippets/install.sh?highlight";

const CATEGORIES = ["Atoms", "Molecules", "Organisms"] as const;

const cardLink =
  "group flex flex-col gap-1 rounded-(--ui-radius-lg) border border-border bg-surface p-4 outline-none transition-colors duration-(--ui-duration-fast) ease-(--ui-ease-out) hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid";

function PageCard({
  to,
  title,
  children,
}: {
  to: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <li className="flex">
      <Link to={to} className={`${cardLink} flex-1`}>
        <span className="flex items-center justify-between gap-2 text-(length:--ui-text-sm)/(--ui-text-sm--line-height) font-semibold text-fg">
          {title}
          <ArrowIcon className="text-fg-muted opacity-0 transition-opacity duration-(--ui-duration-fast) group-hover:opacity-100 group-focus-visible:opacity-100 rtl:-scale-x-100" />
        </span>
        <span className="text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg-muted">
          {children}
        </span>
      </Link>
    </li>
  );
}

function Heading({ id, children }: { id: string; children: string }) {
  return (
    <h2
      id={id}
      className="text-(length:--ui-text-lg)/(--ui-text-lg--line-height) font-semibold tracking-(--ui-text-lg--letter-spacing) text-fg"
    >
      {children}
    </h2>
  );
}

/** The kit at work rather than a screenshot of it: these are the real components. */
function Showcase() {
  const t = useMessages().home.showcase;
  return (
    <Card aria-label={t.label} className="w-full">
      <CardHeader>
        <CardTitle level={2}>{t.title}</CardTitle>
        <CardDescription>{t.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <Tabs defaultValue="summary">
          <TabsList>
            <TabsTab value="summary">{t.summary}</TabsTab>
            <TabsTab value="options">{t.options}</TabsTab>
          </TabsList>
          <TabsPanel value="summary" className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback>AL</AvatarFallback>
              </Avatar>
              <div className="flex min-w-0 flex-col">
                <span className="truncate text-(length:--ui-text-sm)/(--ui-text-sm--line-height) font-medium text-fg">
                  Ada Lovelace
                </span>
                <span className="text-(length:--ui-text-xs)/(--ui-text-xs--line-height) text-fg-muted">
                  {t.pushed}
                </span>
              </div>
              <Badge variant="success" className="ms-auto">
                {t.ready}
              </Badge>
            </div>
            <Progress label={t.rollout} value={72} />
          </TabsPanel>
          <TabsPanel value="options" className="flex flex-col gap-4">
            <Input aria-label={t.releaseName} defaultValue="v0.11.0" />
            <label className="flex items-center gap-3 text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg">
              <Switch name="notify" defaultChecked />
              {t.notify}
            </label>
            <label className="flex items-center gap-2 text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg">
              <Checkbox name="migrations" />
              {t.migrations}
            </label>
          </TabsPanel>
        </Tabs>
        <div className="flex flex-wrap gap-2">
          <Button>{t.deploy}</Button>
          <Button variant="outline">{t.preview}</Button>
          <Button variant="ghost">{t.cancel}</Button>
        </div>
      </CardContent>
    </Card>
  );
}

export function HomePage() {
  const messages = useMessages();
  const t = messages.home;
  const tr = useTranslate();
  return (
    <>
      <section className="grid items-center gap-10 pt-6 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="flex flex-col items-start gap-5">
          <Badge variant="accent">{t.badge(COMPONENTS.length)}</Badge>
          <h1 className="text-4xl leading-[1.1] font-semibold tracking-tight text-balance text-fg sm:text-5xl">
            {t.headline}
          </h1>
          <p className="max-w-[52ch] text-(length:--ui-text-base)/(--ui-text-base--line-height) text-fg-muted">
            {tr(SITE.tagline)} {t.lede}
          </p>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/guides/getting-started"
              className={buttonVariants({ size: "lg" })}
            >
              {t.getStarted}
            </Link>
            <Link
              to="/guides/customization"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              {t.customize}
            </Link>
            <a
              href={SITE.repository}
              className={buttonVariants({ variant: "ghost", size: "lg" })}
            >
              <GitHubIcon />
              GitHub
            </a>
          </div>
          <CodeBlock {...install} className="w-full max-w-md" />
        </div>
        <Showcase />
      </section>

      <ul className="grid gap-3 md:grid-cols-3">
        {t.reasons.map((reason) => (
          <li
            key={reason.title}
            className="flex flex-col gap-1 rounded-(--ui-radius-lg) border border-border bg-surface p-4"
          >
            <span className="text-(length:--ui-text-sm)/(--ui-text-sm--line-height) font-semibold text-fg">
              {reason.title}
            </span>
            <span className="text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg-muted">
              {reason.body}
            </span>
          </li>
        ))}
      </ul>

      <section
        aria-labelledby="home-guides"
        className="flex flex-col gap-3 pt-6"
      >
        <Heading id="home-guides">{messages.sections.Guides}</Heading>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {GUIDES.map((guide) => (
            <PageCard
              key={guide.slug}
              to={`/guides/${guide.slug}`}
              title={tr(guide.title)}
            >
              {tr(guide.summary)}
            </PageCard>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="home-templates"
        className="flex flex-col gap-3 pt-6"
      >
        <Heading id="home-templates">{messages.sections.Templates}</Heading>
        <p className="max-w-[70ch] text-(length:--ui-text-sm)/(--ui-text-base--line-height) text-fg-muted">
          {t.templatesIntro}
        </p>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {TEMPLATES.map((template) => (
            <PageCard
              key={template.slug}
              to={`/templates/${template.slug}`}
              title={tr(template.title)}
            >
              {tr(template.summary)}
            </PageCard>
          ))}
        </ul>
      </section>

      {CATEGORIES.map((category) => (
        <section
          key={category}
          aria-labelledby={`home-${category}`}
          className="flex flex-col gap-3 pt-6"
        >
          <Heading id={`home-${category}`}>
            {messages.sections[category]}
          </Heading>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {COMPONENTS.filter(
              (component) => component.category === category,
            ).map((component) => (
              <PageCard
                key={component.slug}
                to={`/components/${component.slug}`}
                title={component.name}
              >
                {tr(component.summary)}
              </PageCard>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
