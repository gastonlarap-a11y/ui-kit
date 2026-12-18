import {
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
import * as bridge from "../snippets/adoption-bridge.css?highlight";
import { Guide } from "./guide.js";

const GROUPS = [
  {
    name: "colour",
    properties:
      "--ui-canvas, --ui-surface, --ui-surface-overlay, --ui-muted, --ui-muted-fg, --ui-fg, --ui-fg-muted, --ui-border, --ui-border-strong, --ui-ring, --ui-scrim, --ui-accent, --ui-accent-hover, --ui-accent-fg, --ui-danger, --ui-danger-fg, --ui-success, --ui-success-fg, --ui-warning, --ui-warning-fg",
  },
  {
    name: "scale",
    properties:
      "--ui-control-height-sm|md|lg, --ui-radius-sm|md|lg, --ui-text-xs|sm|base|lg (each with --line-height; lg also --letter-spacing), --ui-shadow-sm|md|lg, --ui-focus-ring-offset",
  },
  {
    name: "look",
    properties:
      "--ui-border-width, --ui-border-width-thick, --ui-focus-ring-width, --ui-font-weight-medium|semibold, --ui-font-mono, --ui-disabled-opacity, --ui-hover-opacity, --ui-press-offset, --ui-control-padding-sm|md|lg, --ui-button-padding-sm|md|lg, --ui-control-gap, --ui-control-shadow, --ui-icon-size, --ui-indicator-size, --ui-switch-width|height, --ui-surface-padding, --ui-surface-gap, --ui-popover-padding, --ui-popup-padding, --ui-item-padding-x|y, --ui-cell-padding-x|y, --ui-badge-padding-x|y, --ui-sidebar-width, --ui-sidebar-width-collapsed",
  },
  {
    name: "motion",
    properties: "--ui-duration-fast|base|slow, --ui-ease-out",
  },
  {
    name: "effects",
    properties:
      "--ui-overlay-backdrop, --ui-scrim-backdrop, --ui-bar-backdrop, --ui-bar-opacity",
  },
] as const;

const en = {
  intro: `Importing \`tokens.css\` adds the kit's colour utilities to your Tailwind build and changes nothing else: it never redefines a Tailwind default, so the \`rounded-md\`, \`text-sm\`, \`shadow-sm\` and \`ease-out\` in your own markup keep Tailwind's values after you install the kit. That is measured on every pull request.

Everything the components read is a \`--ui-*\` custom property, so an application that already has a design system of its own adopts the kit by restating those properties once instead of restyling each call site:`,
  properties: "The properties",
  tableLabel: "Properties by group",
  group: "Group",
  groups: {
    colour: "Colour",
    scale: "Scale",
    look: "Look",
    motion: "Motion",
    effects: "Effects",
  },
  live: "[Customization](/guides/customization) lets you move the scale and the look live and copy the block.",
  know: "Three things to know",
  knowList: `- **Contrast becomes yours.** The kit measures its own palette in every combination; once you point the colours at yours, those guarantees describe the kit's values, not your application's.
- **Restate on the element your theme writes to.** A \`var()\` inside a custom property resolves on the element that declares it, and descendants inherit the result. A bridge on \`:root\` therefore follows a theme that rewrites \`--app-*\` on \`<html>\` at run time with no extra code, but not one that rewrites them on a nested element; restate the bridge on that element too.
- **Overriding with \`className\` goes through tailwind-merge,** which only knows Tailwind's own scales. A utility from your own \`@theme\` such as \`text-ui\` is read as a colour and would drop the component's text colour instead of its size; write the size as \`text-(length:--app-text-ui)\`, or restate the \`--ui-*\` property instead.`,
};

const es: typeof en = {
  intro: `Importar \`tokens.css\` agrega las utilidades de color del kit a tu compilación de Tailwind y no cambia nada más: nunca redefine un valor por defecto de Tailwind, así que el \`rounded-md\`, el \`text-sm\`, el \`shadow-sm\` y el \`ease-out\` de tu propio marcado conservan los valores de Tailwind después de instalar el kit. Eso se mide en cada pull request.

Todo lo que leen los componentes es una propiedad \`--ui-*\`, así que una aplicación que ya tiene su propio sistema de diseño adopta el kit redefiniendo esas propiedades una sola vez, en lugar de volver a dar estilo a cada uso:`,
  properties: "Las propiedades",
  tableLabel: "Propiedades por grupo",
  group: "Grupo",
  groups: {
    colour: "Color",
    scale: "Escala",
    look: "Aspecto",
    motion: "Movimiento",
    effects: "Efectos",
  },
  live: "En [Personalización](/guides/customization) puedes mover la escala y el aspecto en vivo y copiar el bloque.",
  know: "Tres cosas que conviene saber",
  knowList: `- **El contraste pasa a ser tuyo.** El kit mide su propia paleta en cada combinación; una vez que apuntas los colores a los tuyos, esas garantías describen los valores del kit, no los de tu aplicación.
- **Redefine en el elemento donde escribe tu tema.** Un \`var()\` dentro de una propiedad se resuelve en el elemento que la declara, y los descendientes heredan el resultado. Por eso un puente en \`:root\` sigue sin código extra a un tema que reescribe \`--app-*\` en \`<html>\` en tiempo de ejecución, pero no a uno que las reescribe en un elemento anidado; redefine el puente también en ese elemento.
- **Sobrescribir con \`className\` pasa por tailwind-merge,** que solo conoce las escalas propias de Tailwind. Una utilidad de tu propio \`@theme\`, como \`text-ui\`, se lee como un color y quitaría el color del texto del componente en vez de su tamaño; escribe el tamaño como \`text-(length:--app-text-ui)\`, o redefine la propiedad \`--ui-*\`.`,
};

const COPY = { en, es };

export function AdoptionGuide() {
  const t = useCopy(COPY);
  return (
    <Guide slug="adoption">
      <Text>{t.intro}</Text>
      <CodeBlock {...bridge} />

      <H2 id="the-properties">{t.properties}</H2>
      <Table
        containerProps={{
          tabIndex: 0,
          role: "region",
          "aria-label": t.tableLabel,
        }}
      >
        <TableHeader>
          <TableRow>
            <TableHead className="w-28">{t.group}</TableHead>
            <TableHead>{t.properties}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {GROUPS.map((group) => (
            <TableRow key={group.name} className="align-top">
              <TableCell>{t.groups[group.name]}</TableCell>
              <TableCell className="whitespace-normal">
                <Code className="bg-transparent px-0 break-words whitespace-normal">
                  {group.properties}
                </Code>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Text>{t.live}</Text>

      <H2 id="three-things-to-know">{t.know}</H2>
      <Text>{t.knowList}</Text>
    </Guide>
  );
}
