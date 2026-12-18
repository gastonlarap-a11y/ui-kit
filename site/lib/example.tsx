import { Skeleton } from "@galarap/ui";
import { createElement, Suspense } from "react";

import type { ExampleEntry } from "../examples/manifest.js";
import { Boundary } from "./boundary.js";
import { useLocale, useMessages, useTranslate } from "./i18n.js";
import { exampleComponent, exampleSource } from "./modules.js";
import { H3, Markdown, Prose } from "./prose.js";
import { useRouter } from "./router.js";

/* `createElement`, not JSX: the component comes from a lookup, and it is the same one
   for the same file on every render. */
function Live({ slug, file }: { slug: string; file: string }) {
  return createElement(exampleComponent(slug, file));
}

function SourceCode({ slug, file }: { slug: string; file: string }) {
  return createElement(exampleSource(slug, file), {
    clamp: true,
    className: "rounded-t-none border-0 border-t",
  });
}

/** The example and nothing else: the document a framed example loads. */
export function ExamplePreview({ slug, file }: { slug: string; file: string }) {
  const t = useMessages();
  const locale = useLocale();
  return (
    <div className="flex min-h-dvh flex-wrap items-center justify-center gap-4 bg-canvas p-6 text-fg">
      <Boundary title={t.failed.example} lang={locale}>
        <Suspense fallback={<Skeleton data-pending className="h-9 w-40" />}>
          <Live slug={slug} file={file} />
        </Suspense>
      </Boundary>
    </div>
  );
}

/**
 * One example: the component running, and under it the file that is running. The code
 * is open, not behind a button, because it is what the reader came for.
 */
export function Example({
  slug,
  entry,
}: {
  slug: string;
  entry: ExampleEntry;
}) {
  const router = useRouter();
  const t = useMessages();
  const tr = useTranslate();
  const locale = useLocale();
  const id = `example-${entry.file}`;
  return (
    <section aria-labelledby={id} className="flex flex-col gap-3">
      <H3 id={id}>{tr(entry.title)}</H3>
      {entry.description ? (
        <Prose>
          <Markdown text={tr(entry.description)} />
        </Prose>
      ) : null}
      <div
        data-slot="example"
        className="overflow-hidden rounded-(--ui-radius-lg) border border-border"
      >
        {entry.frame === undefined ? (
          // An example is code, so it is not translated: what is copied is what ran.
          // The stage says its words are English, so a Spanish page is not read as if
          // they were Spanish. What an example portals follows the document, as its
          // theme does.
          <div
            data-slot="example-preview"
            lang="en"
            className="flex min-h-32 flex-wrap items-center justify-center gap-4 bg-canvas p-6 sm:p-10 [:where(&>*)]:max-w-full"
          >
            <Boundary title={t.failed.example} lang={locale}>
              <Suspense
                fallback={<Skeleton data-pending className="h-9 w-40" />}
              >
                <Live slug={slug} file={entry.file} />
              </Suspense>
            </Boundary>
          </div>
        ) : router.addressable ? (
          <iframe
            data-slot="example-frame"
            title={t.example.frameTitle(tr(entry.title))}
            src={router.href(`/examples/${slug}/${entry.file}`)}
            style={{ height: entry.frame }}
            className="block w-full bg-canvas"
          />
        ) : (
          // A story has no address to load in a frame. The component's own stories run
          // this markup; `Site/Frame` opens each framed example as its own document.
          <p
            data-slot="example-frame"
            className="bg-canvas p-6 text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg-muted"
          >
            {t.example.framed}
          </p>
        )}
        <Boundary title={t.failed.exampleSource}>
          <Suspense fallback={<Skeleton data-pending className="m-4 h-24" />}>
            <SourceCode slug={slug} file={entry.file} />
          </Suspense>
        </Boundary>
      </div>
    </section>
  );
}
