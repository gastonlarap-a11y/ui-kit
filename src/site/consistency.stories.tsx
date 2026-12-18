/// <reference types="vite/client" />
import type { Meta, StoryObj } from "@storybook/react-vite";
import api from "virtual:kit-api";
import { expect } from "storybook/test";

import { GUIDE_PAGES } from "../../site/app.js";
import { GUIDES, SITE, TEMPLATES } from "../../site/content.js";
import { EXAMPLES } from "../../site/examples/manifest.js";
import { API_ES } from "../../site/i18n/api.es.js";
import { TEXT_ES } from "../../site/i18n/es.js";
import { KEYBOARD } from "../../site/keyboard.js";
import { apiKey } from "../../site/lib/i18n.js";
import { EXAMPLE_FILES } from "../../site/lib/modules.js";
import { ALSO_CALLED, PAGES } from "../../site/registry.js";
import * as kit from "../index.js";
import * as componentPages from "./components.stories.js";

/**
 * The docs site is assembled from four lists that nothing forces to agree: what the
 * package exports, the example files on disk, the manifest that orders them, and the
 * pages that are written by hand. These stories are what forces them. A component with
 * no page, a page with no example and an example nobody lists each fail here, so none
 * of the three can reach the published site.
 */
const meta = {
  title: "Site/Consistency",
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const TEMPLATE_FILES = Object.keys(
  import.meta.glob("../../site/templates/*.tsx"),
).map((key) => key.replace(/^.*\/|\.tsx$/g, ""));

const pascal = (slug: string) =>
  slug.replace(/(^|-)([a-z])/g, (_, __, letter: string) =>
    letter.toUpperCase(),
  );

/** Whatever the package exports as a value is documented on some page of the site. */
export const EveryExportIsDocumented: Story = {
  render: () => <p>Compares the barrel with what the site documents.</p>,
  play: async () => {
    const documented = new Set([
      ...api.shared.map((value) => value.name),
      ...api.components.flatMap((component) => [
        ...component.parts.map((part) => part.name),
        ...component.values.map((value) => value.name),
      ]),
    ]);
    await expect(
      Object.keys(kit).filter((name) => !documented.has(name)),
    ).toEqual([]);
    // And a page says something: every component has a summary and at least one part.
    await expect(
      api.components
        .filter(
          (component) => !component.summary || component.parts.length === 0,
        )
        .map((component) => component.slug),
    ).toEqual([]);
  },
};

/** A name the search knows a component by belongs to a component there is. */
export const EveryOtherNameIsOfAComponent: Story = {
  render: () => <p>Compares the search's other names with the components.</p>,
  play: async () => {
    const slugs = new Set(api.components.map((component) => component.slug));
    await expect(
      Object.keys(ALSO_CALLED).filter((slug) => !slugs.has(slug)),
    ).toEqual([]);
  },
};

/** The files under `site/examples/` and the manifest list exactly the same examples. */
export const EveryExampleIsListedAndExists: Story = {
  render: () => <p>Compares the example files with the manifest.</p>,
  play: async () => {
    const listed = Object.entries(EXAMPLES).flatMap(([slug, entries]) =>
      entries.map((entry) => `${slug}/${entry.file}`),
    );
    await expect([...listed].sort()).toEqual([...EXAMPLE_FILES].sort());
    await expect(
      api.components
        .filter((component) => (EXAMPLES[component.slug] ?? []).length === 0)
        .map((component) => component.slug),
    ).toEqual([]);
    await expect(
      Object.keys(EXAMPLES).filter(
        (slug) => !api.components.some((component) => component.slug === slug),
      ),
    ).toEqual([]);
  },
};

/** Every page that is listed can be opened, and every page is tested as a story. */
export const EveryPageIsWrittenAndTested: Story = {
  render: () => (
    <p>Compares the page lists with the modules and their stories.</p>
  ),
  play: async () => {
    await expect(Object.keys(GUIDE_PAGES).sort()).toEqual(
      GUIDES.map((guide) => guide.slug).sort(),
    );
    await expect([...TEMPLATE_FILES].sort()).toEqual(
      TEMPLATES.map((template) => template.slug).sort(),
    );
    await expect(
      api.components
        .map((component) => pascal(component.slug))
        .filter((name) => !(name in componentPages)),
    ).toEqual([]);
    // One address per page: two pages at the same path would shadow each other.
    const paths = PAGES.map((page) => page.path);
    await expect(paths.length).toBe(new Set(paths).size);
  },
};

/**
 * Every sentence the site lists has its Spanish, and the dictionary holds nothing the
 * lists no longer say. The lists stay written once, in English, where they are; this is
 * what makes editing one of them without its translation fail.
 */
export const EverySentenceIsTranslated: Story = {
  render: () => <p>Compares the site's lists with the Spanish dictionary.</p>,
  play: async () => {
    const listed = new Set([
      SITE.tagline,
      ...[...GUIDES, ...TEMPLATES].flatMap((entry) => [
        entry.title,
        entry.summary,
      ]),
      ...api.components.map((component) => component.summary),
      ...Object.values(EXAMPLES).flatMap((entries) =>
        entries.flatMap((entry) =>
          entry.description ? [entry.title, entry.description] : [entry.title],
        ),
      ),
    ]);
    await expect(
      [...listed].filter((sentence) => !(sentence in TEXT_ES)),
    ).toEqual([]);
    await expect(
      Object.keys(TEXT_ES).filter((sentence) => !listed.has(sentence)),
    ).toEqual([]);
    // A translation that only repeats the English was never written.
    await expect(
      Object.entries(TEXT_ES)
        .filter(([english, spanish]) => english === spanish)
        .map(([english]) => english),
    ).toEqual(["Vertical"]);
  },
};

/** What a description writes as code, and where its links lead: neither is translated. */
function codeOf(description: string): string[] {
  return [
    ...new Set(
      [...description.matchAll(/`[^`]+`|\]\([^)]+\)|<\/?[a-z]+>/g)].map(
        (match) => match[0],
      ),
    ),
  ].sort();
}

/**
 * The reference reads in Spanish too: every description of a component, a part, a prop
 * and an exported function has its Spanish, the dictionary holds nothing the reference
 * no longer says, and the code inside a description is the same code in both — a prop
 * name, a value or a link that a translation dropped or reworded fails here. This is
 * what makes editing a JSDoc comment, or taking a Base UI release that rewords one,
 * without its translation fail.
 */
export const EveryDescriptionIsTranslated: Story = {
  render: () => <p>Compares the API reference with its Spanish dictionary.</p>,
  play: async () => {
    const described = new Map(
      [
        ...api.shared,
        ...api.components.flatMap((component) => [
          ...component.parts,
          ...component.parts.flatMap((part) => part.props),
          ...component.values,
        ]),
      ]
        .filter((entry) => entry.description)
        .map((entry) => [apiKey(entry.description), entry.description]),
    );
    await expect(
      [...described.keys()].filter((key) => !(key in API_ES)),
    ).toEqual([]);
    await expect(
      Object.keys(API_ES).filter((key) => !described.has(key)),
    ).toEqual([]);
    await expect(
      Object.entries(API_ES)
        .filter(([english, spanish]) => english === spanish)
        .map(([english]) => english),
    ).toEqual([]);
    await expect(
      [...described]
        .filter(
          ([key, english]) =>
            codeOf(english).join("\n") !== codeOf(API_ES[key] ?? "").join("\n"),
        )
        .map(([key]) => key),
    ).toEqual([]);
  },
};

const STORY_SOURCES = import.meta.glob<string>(
  "../components/*/*.stories.tsx",
  { query: "?raw", import: "default", eager: true },
);

/** How a story presses a key the keyboard table names. */
function pressed(key: string): string {
  if (key === "Tab") return "userEvent.tab(";
  if (key === "Space") return 'userEvent.keyboard(" ")';
  const [modifier, letter] = key.split("+");
  return modifier && letter
    ? `{${modifier}>}${letter.toLowerCase()}{/${modifier}}`
    : `{${key}}`;
}

/**
 * The keyboard table of a component's page lists only keys that component's own stories
 * press, so the page cannot promise a key nobody has seen work.
 */
export const EveryDocumentedKeyIsTested: Story = {
  render: () => (
    <p>Compares the keyboard tables with the stories' key presses.</p>
  ),
  play: async () => {
    const untested = Object.entries(KEYBOARD).flatMap(([slug, rows]) => {
      const source = Object.entries(STORY_SOURCES)
        .filter(([file]) => file.includes(`/components/${slug}/`))
        .map(([, text]) => text)
        .join("\n");
      return rows
        .flatMap((row) => row.keys)
        .filter((key) => !source.includes(pressed(key)))
        .map((key) => `${slug}: ${key}`);
    });
    await expect(untested).toEqual([]);
    await expect(
      Object.keys(KEYBOARD).filter(
        (slug) => !api.components.some((component) => component.slug === slug),
      ),
    ).toEqual([]);
  },
};
