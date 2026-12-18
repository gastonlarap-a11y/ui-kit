import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig, mergeConfig } from "vite";

import shared from "../vite.config.js";
import { extractApi } from "./build/api.js";
import { routePages, type RoutePage } from "./build/plugins.js";
import { GUIDES, SITE, TEMPLATES } from "./content.js";
import { EXAMPLES } from "./examples/manifest.js";
import { TEXT_ES } from "./i18n/es.js";

const repository = fileURLToPath(new URL("..", import.meta.url));

/** GitHub Pages serves the repository from here; `package.json` says where that is. */
const BASE = "/ui-kit/";
const { homepage } = JSON.parse(
  readFileSync(new URL("../package.json", import.meta.url), "utf8"),
) as { homepage: string };
if (!homepage.endsWith(BASE)) {
  throw new Error(`package.json's homepage does not end in the base ${BASE}`);
}

/** Every address the site answers, in both languages: the pages `registry.ts` lists. */
function routes(): RoutePage[] {
  const es = (text: string) => TEXT_ES[text] ?? text;
  const titled = (title: string) => `${title} · ${SITE.name}`;
  const page = (
    path: string,
    title: string,
    description: string,
    listed = true,
  ): RoutePage => ({
    path,
    listed,
    text: {
      en: { title: titled(title), description },
      es: { title: titled(es(title)), description: es(description) },
    },
  });
  return [
    {
      path: "/",
      text: {
        en: { title: SITE.name, description: SITE.tagline },
        es: { title: SITE.name, description: es(SITE.tagline) },
      },
    },
    ...GUIDES.map((guide) =>
      page(`/guides/${guide.slug}`, guide.title, guide.summary),
    ),
    ...extractApi(repository).components.map((component) =>
      page(`/components/${component.slug}`, component.name, component.summary),
    ),
    ...Object.entries(EXAMPLES).flatMap(([slug, entries]) =>
      entries
        .filter((entry) => entry.frame !== undefined)
        .map((entry): RoutePage => ({
          path: `/examples/${slug}/${entry.file}`,
          listed: false,
          text: {
            en: {
              title: titled(entry.title),
              description: `An example of ${slug}, in a frame of its own.`,
            },
            es: {
              title: titled(es(entry.title)),
              description: `Un ejemplo de ${slug}, en un marco propio.`,
            },
          },
        })),
    ),
    ...TEMPLATES.flatMap((template) => [
      page(`/templates/${template.slug}`, template.title, template.summary),
      page(
        `/templates/${template.slug}/preview`,
        template.title,
        template.summary,
        false,
      ),
    ]),
  ];
}

/**
 * The docs site: an application that consumes the kit. Everything it shares with
 * Storybook and the tests — the `@galarap/ui` alias, Tailwind, the highlighting and API
 * plugins — comes from the root config, so a page behaves the same in all three.
 *
 * `base` is where GitHub Pages serves the repository from.
 */
export default mergeConfig(
  shared,
  defineConfig({
    root: fileURLToPath(new URL(".", import.meta.url)),
    base: BASE,
    plugins: [
      routePages(routes, {
        origin: homepage.replace(/\/+$/, ""),
        unprefixed: "en",
      }),
    ],
    build: {
      outDir: fileURLToPath(new URL("../site-dist", import.meta.url)),
      emptyOutDir: true,
      rolldownOptions: {
        output: {
          /* The first load was one file of a megabyte: React, Base UI, the reference
             read from the types and the site's own code, all re-downloaded whenever a
             sentence of a guide changed. Apart, each is cached until it changes itself,
             and the browser fetches them side by side. */
          codeSplitting: {
            groups: [
              {
                name: "react",
                test: /node_modules\/(react|react-dom|scheduler)\//,
              },
              {
                name: "base-ui",
                test: /node_modules\/@(base-ui|floating-ui)\//,
              },
              { name: "api", test: /virtual:kit-api/ },
            ],
          },
        },
      },
    },
  }),
);
