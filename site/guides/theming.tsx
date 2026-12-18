import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@galarap/ui";

import { CodeBlock } from "../lib/code.js";
import { useCopy } from "../lib/i18n.js";
import { Code, H2, Text } from "../lib/prose.js";
import { BRANDS } from "../lib/settings.js";
import * as themeDocument from "../snippets/theme-document.html?highlight";
import * as themeScoped from "../snippets/theme-scoped.tsx?highlight";
import { Guide } from "./guide.js";

const en = {
  intro:
    "Two independent attributes, both usable on `<html>` or on any subtree. The preferences button in this site's header sets them on the document, so every page, including the templates, follows.",
  tableLabel: "Theme attributes",
  attribute: "Attribute",
  values: "Values",
  defaultBrand: "default",
  dark: "opts that subtree into the dark colour scheme",
  scoped: "Scoped to part of a page",
  six: "The six combinations, each in a subtree of its own, on this one page:",
  schemes: { light: "light", dark: "dark" },
  popups: "Popups follow the document",
  popupsBody:
    "A dialog, a menu or a tooltip renders into `<body>`, so it resolves the theme of `<html>`, not of the subtree its trigger sits in. Scoped theming works in place; popups follow the document. Give `DialogContent` a `portalProps.container` inside the themed subtree when a popup has to match it.",
  more: "To change more than the palette, see [Customization](/guides/customization).",
};

const es: typeof en = {
  intro:
    "Dos atributos independientes, que se pueden poner en `<html>` o en cualquier subárbol. El botón de preferencias de la cabecera de este sitio los escribe en el documento, así que todas las páginas, incluidas las plantillas, los siguen.",
  tableLabel: "Atributos del tema",
  attribute: "Atributo",
  values: "Valores",
  defaultBrand: "por defecto",
  dark: "pone ese subárbol en el esquema de color oscuro",
  scoped: "Limitado a una parte de la página",
  six: "Las seis combinaciones, cada una en su propio subárbol, en esta misma página:",
  schemes: { light: "claro", dark: "oscuro" },
  popups: "Los popups siguen al documento",
  popupsBody:
    "Un diálogo, un menú o un tooltip se dibuja dentro de `<body>`, así que toma el tema de `<html>` y no el del subárbol donde está su disparador. El tema acotado funciona en su lugar; los popups siguen al documento. Dale a `DialogContent` un `portalProps.container` dentro del subárbol con tema cuando un popup tenga que coincidir con él.",
  more: "Para cambiar algo más que la paleta, mira [Personalización](/guides/customization).",
};

const COPY = { en, es };

export function ThemingGuide() {
  const t = useCopy(COPY);
  return (
    <Guide slug="theming">
      <Text>{t.intro}</Text>
      <Table
        containerProps={{
          tabIndex: 0,
          role: "region",
          "aria-label": t.tableLabel,
        }}
      >
        <TableHeader>
          <TableRow>
            <TableHead>{t.attribute}</TableHead>
            <TableHead>{t.values}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>
              <Code>data-theme</Code>
            </TableCell>
            <TableCell>
              <Code>blue</Code> ({t.defaultBrand}), <Code>green</Code>,{" "}
              <Code>purple</Code>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>
              <Code>class=&quot;dark&quot;</Code>
            </TableCell>
            <TableCell className="whitespace-normal">{t.dark}</TableCell>
          </TableRow>
        </TableBody>
      </Table>
      <CodeBlock {...themeDocument} />

      <H2 id="scoped-to-part-of-a-page">{t.scoped}</H2>
      <CodeBlock {...themeScoped} />
      <Text>{t.six}</Text>
      <div className="grid gap-3 sm:grid-cols-2">
        {(["light", "dark"] as const).map((scheme) => (
          // `text-fg` is restated here: colour is inherited as a computed value, so
          // without it the label would keep the ink of the page around the subtree.
          <div
            key={scheme}
            className={`${scheme === "dark" ? "dark" : ""} flex flex-col gap-3 rounded-(--ui-radius-lg) border border-border bg-canvas p-4 text-fg`}
          >
            <span className="text-(length:--ui-text-xs)/(--ui-text-xs--line-height) font-medium text-fg-muted">
              {t.schemes[scheme]}
            </span>
            <div className="flex flex-wrap gap-2">
              {BRANDS.map((brand) => (
                <div key={brand} data-theme={brand}>
                  <Button size="sm">{brand}</Button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <H2 id="popups-follow-the-document">{t.popups}</H2>
      <Text>{t.popupsBody}</Text>
      <Text>{t.more}</Text>
    </Guide>
  );
}
