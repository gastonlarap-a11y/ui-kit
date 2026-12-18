import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { codeToHtml } from "shiki";
import type { Plugin } from "vite";

import { extractApi } from "./api.js";

const HIGHLIGHT_QUERY = "?highlight";
const HIGHLIGHT_PREFIX = "\0highlight:";
const HIGHLIGHT_SUFFIX = ".highlighted.js";

const LANGUAGES: Record<string, string> = {
  ".tsx": "tsx",
  ".ts": "ts",
  ".css": "css",
  ".sh": "bash",
  ".html": "html",
};

/**
 * `import { code, html } from "./example.tsx?highlight"` gives a file's text and the
 * same text highlighted at build time, so the browser downloads no highlighter. Both
 * schemes are in the markup as custom properties and `site/code.css` picks one.
 *
 * The module id is virtual and ends in `.js` on purpose: Vite picks a pipeline by the
 * id's extension, and would hand a `.css` file's highlighted module to PostCSS.
 */
export function highlight(): Plugin {
  return {
    name: "site:highlight",
    enforce: "pre",
    async resolveId(source, importer) {
      if (!source.endsWith(HIGHLIGHT_QUERY)) return null;
      const target = source.slice(0, -HIGHLIGHT_QUERY.length);
      const resolved = await this.resolve(target, importer, { skipSelf: true });
      if (!resolved) {
        throw new Error(`Cannot highlight ${target}: imported by ${importer}`);
      }
      return HIGHLIGHT_PREFIX + resolved.id + HIGHLIGHT_SUFFIX;
    },
    async load(id) {
      if (!id.startsWith(HIGHLIGHT_PREFIX)) return null;
      const file = id.slice(HIGHLIGHT_PREFIX.length, -HIGHLIGHT_SUFFIX.length);
      const lang = LANGUAGES[path.extname(file)];
      if (!lang) throw new Error(`No highlighting language for ${file}`);
      this.addWatchFile(file);
      const code = (await readFile(file, "utf8")).trimEnd();
      const html = await codeToHtml(code, {
        lang,
        themes: { light: "github-light-default", dark: "github-dark-default" },
        defaultColor: false,
      });
      return `export const code = ${JSON.stringify(code)};\nexport const html = ${JSON.stringify(html)};`;
    },
  };
}

const API_ID = "virtual:kit-api";

/** `import api from "virtual:kit-api"`: what `extractApi` reads from the sources. */
export function kitApi(root: string): Plugin {
  return {
    name: "site:kit-api",
    resolveId(source) {
      return source === API_ID ? `\0${API_ID}` : null;
    },
    load(id) {
      if (id !== `\0${API_ID}`) return null;
      return `export default ${JSON.stringify(extractApi(root))};`;
    },
  };
}

export interface RoutePage {
  /** A site path with no trailing slash: `/components/button`. */
  path: string;
  /** Its title and description in each language the site is written in. */
  text: Readonly<Record<string, { title: string; description: string }>>;
  /** False for a page that only exists to be framed by another: it is not in the sitemap. */
  listed?: boolean;
}

export interface SiteAddress {
  /** Where the site is published, with no trailing slash: `https://example.com/ui-kit`. */
  origin: string;
  /** The language whose addresses carry no prefix. */
  unprefixed: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Writes one `index.html` per route and per language after the build, each with its own
 * title and description, plus a `404.html` and a `sitemap.xml`. The site is rendered in
 * the browser, but GitHub Pages only answers 200 for a file that exists: without these
 * a shared link to a component would load through the 404 page, and say so to whatever
 * fetched it.
 *
 * Every page names its twin in the other language (`hreflang`) and itself as canonical,
 * with absolute addresses, which is what lets a search engine index both and offer each
 * reader theirs.
 */
export function routePages(
  routes: () => RoutePage[],
  site: SiteAddress,
): Plugin {
  let outDir = "";
  /** `/components/button` in `locale`, as it sits under the published root. */
  const localized = (route: string, locale: string) => {
    const prefix = locale === site.unprefixed ? "" : `/${locale}`;
    return `${prefix}${route === "/" ? "" : route}/`;
  };
  return {
    name: "site:route-pages",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      const shell = await readFile(path.join(outDir, "index.html"), "utf8");
      const page = (route: RoutePage, locale: string) => {
        const text = route.text[locale];
        if (!text) {
          throw new Error(`${route.path} has no title in "${locale}"`);
        }
        const locales = Object.keys(route.text);
        const links = [
          `<link rel="canonical" href="${site.origin}${localized(route.path, locale)}" />`,
          ...locales.map(
            (other) =>
              `<link rel="alternate" hreflang="${other}" href="${site.origin}${localized(route.path, other)}" />`,
          ),
          `<link rel="alternate" hreflang="x-default" href="${site.origin}${localized(route.path, site.unprefixed)}" />`,
        ].join("\n    ");
        const html = shell
          .replace(/<html lang="[^"]*"/, `<html lang="${locale}"`)
          .replace(
            /<title>[^<]*<\/title>/,
            `<title>${escapeHtml(text.title)}</title>`,
          )
          .replace(
            /(<meta\s+name="description"\s+content=")[^"]*(")/,
            `$1${escapeHtml(text.description)}$2`,
          )
          .replace("</head>", `  ${links}\n  </head>`);
        for (const expected of [
          `<html lang="${locale}"`,
          `<title>${escapeHtml(text.title)}</title>`,
          `content="${escapeHtml(text.description)}"`,
          'rel="canonical"',
        ]) {
          if (!html.includes(expected)) {
            throw new Error(
              `index.html has nowhere to write ${expected} for ${route.path}`,
            );
          }
        }
        return html;
      };

      const all = routes();
      // Before any page is written: the first one written is the shell's own file.
      const pages = all.flatMap((route) =>
        Object.keys(route.text).map((locale) => ({
          file: path.join(outDir, localized(route.path, locale), "index.html"),
          html: page(route, locale),
        })),
      );
      for (const { file, html } of pages) {
        await mkdir(path.dirname(file), { recursive: true });
        await writeFile(file, html);
      }
      await writeFile(path.join(outDir, "404.html"), shell);

      const entries = all
        .filter((route) => route.listed !== false)
        .flatMap((route) => {
          const locales = Object.keys(route.text);
          const alternates = locales
            .map(
              (other) =>
                `    <xhtml:link rel="alternate" hreflang="${other}" href="${site.origin}${localized(route.path, other)}" />`,
            )
            .join("\n");
          return locales.map(
            (locale) =>
              `  <url>\n    <loc>${site.origin}${localized(route.path, locale)}</loc>\n${alternates}\n  </url>`,
          );
        });
      await writeFile(
        path.join(outDir, "sitemap.xml"),
        [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
          ...entries,
          "</urlset>",
          "",
        ].join("\n"),
      );
    },
  };
}
