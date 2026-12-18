import api from "virtual:kit-api";

import type { ApiComponent } from "./build/api.js";
import { GUIDES, TEMPLATES } from "./content.js";

/**
 * Every page of the site, in one list. The sidebar, the search, the route table and
 * the redirects from the old Storybook addresses are all read from it, so a page cannot
 * be reachable from one and missing from another.
 */

export const SECTIONS = [
  "Guides",
  "Atoms",
  "Molecules",
  "Organisms",
  "Templates",
] as const;

export type Section = (typeof SECTIONS)[number];

export interface Page {
  path: string;
  title: string;
  section: Section;
  summary: string;
  /** Extra words the search matches: a component's parts, for instance. */
  keywords: readonly string[];
  legacy?: string;
}

export const COMPONENTS: readonly ApiComponent[] = api.components;

/**
 * What other kits, and Spanish, call a component, by its slug. The search matches these
 * as well: whoever types "modal" is looking for `Dialog`. `Site/Consistency` fails on a
 * slug that is no component.
 */
export const ALSO_CALLED: Readonly<Record<string, readonly string[]>> = {
  accordion: ["acordeón", "faq"],
  alert: ["banner", "callout", "aviso"],
  "alert-dialog": ["modal", "confirmation", "confirmación"],
  "app-shell": ["sidebar", "layout", "barra lateral", "menú lateral"],
  "bar-chart": ["chart", "graph", "histogram", "gráfico", "gráfico de barras"],
  calendar: ["date", "month", "range", "calendario", "fecha"],
  carousel: ["slideshow", "gallery", "carrusel", "galería"],
  combobox: ["multiselect", "tags", "etiquetas"],
  "command-menu": ["command palette", "cmdk", "paleta de comandos"],
  "data-table": ["grid", "datagrid", "tabla de datos"],
  "date-picker": ["datepicker", "date input", "fecha", "selector de fecha"],
  dialog: ["modal", "popup", "ventana modal"],
  "donut-chart": ["pie", "pie chart", "chart", "gráfico", "torta", "dona"],
  drawer: ["sheet", "side panel", "panel lateral"],
  "dropdown-menu": ["dropdown", "menu", "menú desplegable"],
  "file-upload": ["dropzone", "uploader", "subir archivos", "adjuntar"],
  "line-chart": [
    "chart",
    "graph",
    "area chart",
    "gráfico",
    "gráfico de líneas",
  ],
  "otp-field": ["pin", "verification code", "código de verificación"],
  "preview-card": ["hover card", "hovercard"],
  progress: ["loader", "barra de progreso"],
  select: ["dropdown", "desplegable", "lista desplegable"],
  skeleton: ["placeholder", "loading", "cargando"],
  sparkline: ["trend", "mini chart", "tendencia", "minigráfico"],
  spinner: ["loader", "loading", "cargando"],
  stepper: ["wizard", "steps", "pasos", "asistente"],
  switch: ["toggle", "interruptor"],
  tabs: ["pestañas"],
  toast: ["snackbar", "notification", "notificación"],
  "toggle-group": ["segmented control", "button group"],
  tooltip: ["hint", "ayuda"],
};

/** Storybook built a page's id from its title: `Molecules/AlertDialog` → `molecules-alertdialog`. */
function storybookId(category: string, name: string): string {
  return `${category}-${name}`.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export const PAGES: readonly Page[] = [
  ...GUIDES.map((guide) => ({
    path: `/guides/${guide.slug}`,
    title: guide.title,
    section: "Guides" as const,
    summary: guide.summary,
    keywords: [],
    legacy: guide.legacy,
  })),
  ...COMPONENTS.map((component) => ({
    path: `/components/${component.slug}`,
    title: component.name,
    section: component.category,
    summary: component.summary,
    keywords: [
      ...component.parts.map((part) => part.name),
      ...component.values.map((value) => value.name),
      ...(ALSO_CALLED[component.slug] ?? []),
    ],
    legacy: storybookId(component.category, component.name),
  })),
  ...TEMPLATES.map((template) => ({
    path: `/templates/${template.slug}`,
    title: template.title,
    section: "Templates" as const,
    summary: template.summary,
    keywords: [],
    legacy: template.legacy,
  })),
];

export function findPage(path: string): Page | undefined {
  return PAGES.find((page) => page.path === path);
}

export function findComponent(slug: string): ApiComponent | undefined {
  return COMPONENTS.find((component) => component.slug === slug);
}

/**
 * The brand and scheme an old address asked for: `&globals=theme:green;scheme:dark`.
 * Unknown values are dropped, so the result is safe to hand to `setSettings`.
 */
export function legacyAppearance(search: string): {
  brand?: "blue" | "green" | "purple";
  scheme?: "light" | "dark";
} {
  const globals = new URLSearchParams(search).get("globals") ?? "";
  const pairs = new Map(
    globals.split(";").map((pair): [string, string] => {
      const [key = "", value = ""] = pair.split(":");
      return [key, value];
    }),
  );
  const brand = (["blue", "green", "purple"] as const).find(
    (option) => option === pairs.get("theme"),
  );
  const scheme = (["light", "dark"] as const).find(
    (option) => option === pairs.get("scheme"),
  );
  return { ...(brand && { brand }), ...(scheme && { scheme }) };
}

/**
 * Where an address of the old Storybook site lives now. Those were all the site root
 * with a query, `?path=/docs/atoms-button--docs` or `?path=/story/atoms-button--sizes`.
 */
export function legacyRedirect(search: string): string | null {
  const old = new URLSearchParams(search).get("path");
  const id = old ? /^\/(?:docs|story)\/(.+?)--/.exec(old)?.[1] : undefined;
  if (!id) return null;
  return PAGES.find((page) => page.legacy === id)?.path ?? null;
}
