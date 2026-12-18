/// <reference types="vite/client" />
import { lazy, type ComponentType, type LazyExoticComponent } from "react";

import { CodeBlock, type CodeBlockProps } from "./code.js";

/**
 * The example and template files, loaded on demand: once as the component to render and
 * once as their own highlighted text. A page that shows one downloads that one.
 *
 * Each is a `React.lazy` component kept by its file name, so a page renders the same
 * component every time and React suspends on it the way it does on any lazy route.
 */

interface Source {
  code: string;
  html: string;
}

/** A file's source, drawn: everything `CodeBlock` takes except the text itself. */
export type SourceProps = Omit<CodeBlockProps, "code" | "html">;

type Loader<T> = () => Promise<T>;
type Lazy<P> = LazyExoticComponent<ComponentType<P>>;

const EXAMPLES = import.meta.glob<Record<string, unknown>>(
  "../examples/*/*.tsx",
);
const EXAMPLE_SOURCES = import.meta.glob<Source>("../examples/*/*.tsx", {
  query: "?highlight",
});
const TEMPLATES = import.meta.glob<Record<string, unknown>>(
  "../templates/*.tsx",
);
const TEMPLATE_SOURCES = import.meta.glob<Source>("../templates/*.tsx", {
  query: "?highlight",
});

/** `accordion/default`, as the manifest writes it. */
export const EXAMPLE_FILES: readonly string[] = Object.keys(EXAMPLES).map(
  (key) => key.replace(/^\.\.\/examples\/|\.tsx$/g, ""),
);

function find<T>(files: Record<string, Loader<T>>, key: string): Loader<T> {
  const loader = files[key];
  if (!loader) throw new Error(`No such file: ${key}`);
  return loader;
}

const components = new Map<string, Lazy<object>>();
const sources = new Map<string, Lazy<SourceProps>>();

/** A file exports one component, under a name of its own: that is the one to render. */
function component(
  files: Record<string, Loader<Record<string, unknown>>>,
  key: string,
) {
  let cached = components.get(key);
  if (!cached) {
    const load = find(files, key);
    cached = lazy(async () => {
      const exported = Object.values(await load()).filter(
        (value): value is ComponentType => typeof value === "function",
      );
      const [only] = exported;
      if (!only || exported.length > 1) {
        throw new Error(`${key} must export exactly one component`);
      }
      return { default: only };
    });
    components.set(key, cached);
  }
  return cached;
}

function source(files: Record<string, Loader<Source>>, key: string) {
  let cached = sources.get(key);
  if (!cached) {
    const load = find(files, key);
    cached = lazy(async () => {
      const { code, html } = await load();
      return {
        default: (props: SourceProps) => (
          <CodeBlock code={code} html={html} {...props} />
        ),
      };
    });
    sources.set(key, cached);
  }
  return cached;
}

export const exampleComponent = (slug: string, file: string) =>
  component(EXAMPLES, `../examples/${slug}/${file}.tsx`);

export const exampleSource = (slug: string, file: string) =>
  source(EXAMPLE_SOURCES, `../examples/${slug}/${file}.tsx`);

export const templateComponent = (slug: string) =>
  component(TEMPLATES, `../templates/${slug}.tsx`);

export const templateSource = (slug: string) =>
  source(TEMPLATE_SOURCES, `../templates/${slug}.tsx`);
