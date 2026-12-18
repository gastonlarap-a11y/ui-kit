import {
  buttonVariants,
  Code,
  PageHeader,
  PageHeaderActions,
  PageHeaderContent,
  PageHeaderDescription,
  PageHeaderTitle,
  Skeleton,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
  Toggle,
  ToggleGroup,
} from "@galarap/ui";
import { createElement, Suspense, useState } from "react";

import { SITE, type ContentEntry } from "../content.js";
import { Boundary } from "../lib/boundary.js";
import { useLocale, useMessages, useTranslate } from "../lib/i18n.js";
import { ExternalIcon } from "../lib/icons.js";
import { templateComponent, templateSource } from "../lib/modules.js";
import { Prose } from "../lib/prose.js";
import { useRouter } from "../lib/router.js";

const WIDTHS = [
  { id: "phone", px: 390 },
  { id: "tablet", px: 768 },
  { id: "desktop", px: null },
] as const;

type Width = (typeof WIDTHS)[number]["id"];

/** The template itself and nothing else: what the frame on its page loads. */
export function TemplatePreview({ slug }: { slug: string }) {
  const t = useMessages();
  const locale = useLocale();
  return (
    <Boundary title={t.failed.template} lang={locale}>
      <Suspense fallback={<Skeleton data-pending className="m-6 h-64" />}>
        <Loaded slug={slug} />
      </Suspense>
    </Boundary>
  );
}

/**
 * Where a template's links lead on this site. A template takes them as props, because
 * only the application knows its routes; here they are the sibling previews, so no link
 * on a page leads nowhere.
 */
const LINKS: Record<
  string,
  (preview: (slug: string) => string) => Record<string, string>
> = {
  "sign-in": (preview) => ({
    signUpHref: preview("sign-up"),
    forgotHref: preview("forgot-password"),
  }),
  "sign-up": (preview) => ({
    signInHref: preview("sign-in"),
    termsHref: `${SITE.repository}/blob/main/LICENSE`,
  }),
  "forgot-password": (preview) => ({
    signInHref: preview("sign-in"),
    resetHref: preview("reset-password"),
  }),
  "reset-password": (preview) => ({
    signInHref: preview("sign-in"),
    forgotHref: preview("forgot-password"),
  }),
  "record-detail": (preview) => ({ customersHref: preview("projects") }),
};

/* `createElement`, not JSX: the component comes from a lookup, and it is the same one
   for the same file on every render. */
function Loaded({ slug }: { slug: string }) {
  const router = useRouter();
  const links = LINKS[slug]?.((to) => router.href(`/templates/${to}/preview`));
  return createElement(templateComponent(slug), links);
}

function TemplateSource({ slug }: { slug: string }) {
  return createElement(templateSource(slug));
}

/**
 * A whole page to copy. It runs in a frame of its own, because a page is laid out
 * against its viewport: the width buttons resize that viewport, and the frame is this
 * same site, so it shows the brand, scheme and direction chosen here.
 */
export function TemplatePage({ template }: { template: ContentEntry }) {
  const router = useRouter();
  const failed = useMessages().failed;
  const t = useMessages().template;
  const tr = useTranslate();
  const [width, setWidth] = useState<Width>("desktop");
  const px = WIDTHS.find((option) => option.id === width)?.px ?? null;
  const preview = `/templates/${template.slug}/preview`;

  return (
    <>
      <PageHeader>
        <PageHeaderContent>
          <PageHeaderTitle>{tr(template.title)}</PageHeaderTitle>
          <PageHeaderDescription>{tr(template.summary)}</PageHeaderDescription>
        </PageHeaderContent>
        {router.addressable ? (
          <PageHeaderActions>
            <a
              href={router.href(preview)}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({ variant: "outline" })}
            >
              {t.openFullScreen}
              <ExternalIcon />
            </a>
          </PageHeaderActions>
        ) : null}
      </PageHeader>

      <Prose>
        <p>{t.intro(<Code>@galarap/ui</Code>)}</p>
      </Prose>

      <Tabs defaultValue="preview">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <TabsList>
            <TabsTab value="preview">{t.preview}</TabsTab>
            <TabsTab value="code">{t.code}</TabsTab>
          </TabsList>
          <ToggleGroup
            aria-label={t.previewWidth}
            value={[width]}
            onValueChange={(next: unknown[]) => {
              const chosen = WIDTHS.find((option) => option.id === next[0]);
              if (chosen) setWidth(chosen.id);
            }}
          >
            {WIDTHS.map((option) => (
              <Toggle
                key={option.id}
                value={option.id}
                size="sm"
                className="w-auto px-3"
              >
                {t.widths[option.id]}
              </Toggle>
            ))}
          </ToggleGroup>
        </div>
        <TabsPanel value="preview">
          <div className="overflow-x-auto rounded-(--ui-radius-lg) border border-border bg-muted">
            <div
              data-slot="template-frame"
              className="mx-auto h-[760px] bg-canvas transition-[width] duration-(--ui-duration-base) ease-(--ui-ease-out)"
              style={{ width: px === null ? "100%" : `${px}px` }}
            >
              {router.addressable ? (
                <iframe
                  title={t.frameTitle(tr(template.title))}
                  src={router.href(preview)}
                  className="size-full"
                />
              ) : (
                // A story has no address to load in a frame. `Templates/` runs each
                // page, and `Site/Frame` opens each preview as its own document.
                <p className="p-6 text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg-muted">
                  {t.framed}
                </p>
              )}
            </div>
          </div>
        </TabsPanel>
        <TabsPanel value="code">
          <Boundary title={failed.templateSource}>
            <Suspense fallback={<Skeleton data-pending className="h-64" />}>
              <TemplateSource slug={template.slug} />
            </Suspense>
          </Boundary>
        </TabsPanel>
      </Tabs>
    </>
  );
}
