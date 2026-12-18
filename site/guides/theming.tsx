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
import * as themeSystem from "../snippets/theme-system.css?highlight";
import { Guide } from "./guide.js";

const en = {
  intro:
    "Two independent attributes, both usable on `<html>` or on any subtree. The preferences button in this site's header sets them on the document, so every page, including the templates, follows.",
  tableLabel: "Theme attributes",
  attribute: "Attribute",
  values: "Values",
  defaultBrand: "default",
  dark: "opts that subtree into the dark colour scheme",
  light:
    "opts that subtree into the light one, inside a dark page too. A page with neither class is light",
  system: "Following the system",
  systemBody:
    'Every colour is declared once, as `light-dark(light, dark)`, and the browser picks the side from the element\'s `color-scheme`. `class="dark"` and `class="light"` only set that property, so an application that wants neither class can set it itself: declare both schemes on `html` and the kit is light or dark with the reader\'s system, and changes with it, with no script. A page that carries `<meta name="color-scheme" content="light dark">` has declared the same thing, and follows the system too.',
  systemChoice:
    'To let a reader choose, put `class="dark"` or `class="light"` on `<html>` when they do and neither when they follow the system: a class outranks the declaration, whether you wrote it on `html` or on `:root`. The preferences of this site work that way.',
  systemFloor:
    "`light-dark()` has been in every browser since May 2024 (Chrome 123, Firefox 120, Safari 17.5). In an older one the kit's colours do not resolve.",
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
  light:
    "pone ese subárbol en el claro, también dentro de una página oscura. Una página sin ninguna de las dos clases es clara",
  system: "Seguir al sistema",
  systemBody:
    'Cada color se declara una vez, como `light-dark(claro, oscuro)`, y el navegador elige el lado según el `color-scheme` del elemento. `class="dark"` y `class="light"` solo fijan esa propiedad, así que una aplicación que no quiere ninguna de las dos clases puede fijarla ella misma: declara ambos esquemas en `html` y el kit queda claro u oscuro según el sistema de quien lee, y cambia con él, sin ningún script. Una página que lleva `<meta name="color-scheme" content="light dark">` ha declarado lo mismo, y también sigue al sistema.',
  systemChoice:
    'Para dejar que quien lee elija, pon `class="dark"` o `class="light"` en `<html>` cuando lo haga y ninguna cuando siga al sistema: una clase pesa más que la declaración, la hayas escrito en `html` o en `:root`. Las preferencias de este sitio funcionan así.',
  systemFloor:
    "`light-dark()` está en todos los navegadores desde mayo de 2024 (Chrome 123, Firefox 120, Safari 17.5). En uno anterior los colores del kit no se resuelven.",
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
          <TableRow>
            <TableCell>
              <Code>class=&quot;light&quot;</Code>
            </TableCell>
            <TableCell className="whitespace-normal">{t.light}</TableCell>
          </TableRow>
        </TableBody>
      </Table>
      <CodeBlock {...themeDocument} />

      <H2 id="following-the-system">{t.system}</H2>
      <Text>{t.systemBody}</Text>
      <CodeBlock {...themeSystem} />
      <Text>{t.systemChoice}</Text>
      <Text>{t.systemFloor}</Text>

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
