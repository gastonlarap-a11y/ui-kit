import { Skeleton } from "@galarap/ui";
import {
  lazy,
  Suspense,
  useEffect,
  ViewTransition,
  type ComponentType,
  type LazyExoticComponent,
} from "react";

import { GUIDES, TEMPLATES } from "./content.js";
import { EXAMPLES } from "./examples/manifest.js";
import { Frame } from "./frame.js";
import { Boundary } from "./lib/boundary.js";
import { ExamplePreview } from "./lib/example.js";
import { useMessages } from "./lib/i18n.js";
import { useRouter } from "./lib/router.js";
import { useSettings } from "./lib/settings.js";
import { ComponentPage } from "./pages/component.js";
import { HomePage } from "./pages/home.js";
import { NotFoundPage } from "./pages/not-found.js";
import { TemplatePage, TemplatePreview } from "./pages/template.js";
import { findComponent } from "./registry.js";

/* One module per guide, downloaded when it is opened. `Site/Consistency` checks that
   every guide in `content.ts` has an entry here and that nothing else does. */
export const GUIDE_PAGES: Record<string, LazyExoticComponent<ComponentType>> = {
  "getting-started": lazy(async () => ({
    default: (await import("./guides/getting-started.js")).GettingStartedGuide,
  })),
  theming: lazy(async () => ({
    default: (await import("./guides/theming.js")).ThemingGuide,
  })),
  customization: lazy(async () => ({
    default: (await import("./guides/customization.js")).CustomizationGuide,
  })),
  tokens: lazy(async () => ({
    default: (await import("./guides/tokens.js")).TokensGuide,
  })),
  sizing: lazy(async () => ({
    default: (await import("./guides/sizing.js")).SizingGuide,
  })),
  direction: lazy(async () => ({
    default: (await import("./guides/direction.js")).DirectionGuide,
  })),
  accessibility: lazy(async () => ({
    default: (await import("./guides/accessibility.js")).AccessibilityGuide,
  })),
  adoption: lazy(async () => ({
    default: (await import("./guides/adoption.js")).AdoptionGuide,
  })),
};

function Page({ path }: { path: string }) {
  if (path === "/") return <HomePage />;

  const [, section, slug, rest] = path.split("/");
  if (!slug || rest) return <NotFoundPage path={path} />;

  if (section === "components") {
    const component = findComponent(slug);
    // Keyed, so the examples of one component are not reused for the next.
    if (component) return <ComponentPage key={slug} component={component} />;
  }
  if (section === "guides") {
    const Guide = GUIDES.some((guide) => guide.slug === slug)
      ? GUIDE_PAGES[slug]
      : undefined;
    if (Guide) return <Guide />;
  }
  if (section === "templates") {
    const template = TEMPLATES.find((entry) => entry.slug === slug);
    if (template) return <TemplatePage key={slug} template={template} />;
  }
  return <NotFoundPage path={path} />;
}

/** The whole site: the page the address names, inside the frame. */
export function App() {
  const { path, locale } = useRouter();
  const t = useMessages();

  /* A framed example on its own, for the same reason a template gets its own page. */
  const [, slug, file] = /^\/examples\/([\w-]+)\/([\w-]+)$/.exec(path) ?? [];
  const example =
    slug && file && EXAMPLES[slug]?.some((entry) => entry.file === file)
      ? { slug, file }
      : undefined;
  /* A template on its own, with no frame around it: what its page shows in a frame and
     what "Open full screen" opens. */
  const [, named] = /^\/templates\/([\w-]+)\/preview$/.exec(path) ?? [];
  const preview =
    named && TEMPLATES.some((template) => template.slug === named)
      ? named
      : undefined;

  /* The document says which language it is in, so a screen reader pronounces it and a
     browser offers to translate the right one. An example or a template on its own is
     code, which is not translated: that document is English at either address. */
  const lang = example || preview ? "en" : locale;
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  /* Subscribed here, above every route, so a page open in a frame follows the brand
     and scheme chosen in the page around it. */
  useSettings();

  if (example)
    return <ExamplePreview slug={example.slug} file={example.file} />;
  if (preview) return <TemplatePreview slug={preview} />;

  return (
    <Frame>
      {/* One page fades into the next. React animates only what changes inside a
          Transition, which is how the router moves; `site.css` sets the pace and
          switches it off for a reader who asked for less motion. */}
      <ViewTransition default="page">
        <div>
          <Boundary key={path} title={t.failed.page}>
            <Suspense fallback={<Skeleton data-pending className="h-64" />}>
              <Page path={path} />
            </Suspense>
          </Boundary>
        </div>
      </ViewTransition>
    </Frame>
  );
}
