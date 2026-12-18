import { CodeBlock } from "../lib/code.js";
import { useCopy } from "../lib/i18n.js";
import { H2, H3, Text } from "../lib/prose.js";
import * as first from "../snippets/first-component.tsx?highlight";
import * as install from "../snippets/install.sh?highlight";
import * as overrideClass from "../snippets/override-class.tsx?highlight";
import * as overrideSlot from "../snippets/override-slot.css?highlight";
import * as precompiled from "../snippets/setup-precompiled.ts?highlight";
import * as root from "../snippets/setup-root.css?highlight";
import * as tailwind from "../snippets/setup-tailwind.css?highlight";
import { Guide } from "./guide.js";

const en = {
  install: "Install",
  requires:
    "Requires React 19 and, for the Tailwind path, Tailwind CSS 4.3 or newer. The kit declares each colour once with `light-dark()`, so it needs a browser that has it: Chrome and Edge 123, Firefox 120, Safari 17.5 — all since May 2024.",
  popups: "Popups",
  popupsBody:
    "Dialogs, menus and tooltips render into `<body>`. Give the element your application renders into a stacking context of its own, as Base UI recommends, so a `z-index` in your page never paints over them:",
  styles: "Set up the styles",
  stylesIntro:
    "Pick one of the two paths. Both give the same result; the first produces less CSS.",
  withTailwind: "With Tailwind CSS v4",
  withTailwindIntro:
    "Import the tokens and point Tailwind at the package, so your own build emits only the utilities these components actually render:",
  withTailwindAfter:
    "The tokens add colour utilities (`bg-surface`, `text-fg-muted`, …) and redefine none of Tailwind's own, so the `rounded-md` or `text-sm` in your markup keeps its value. To make the components match a design system you already have, restate the `--ui-*` properties once: [Customization](/guides/customization) lets you try it here, and [Adopting in an existing app](/guides/adoption) walks through the bridge.",
  withoutTailwind: "Without Tailwind",
  withoutTailwindIntro:
    "Import the precompiled stylesheet instead. It ships without preflight, so it will not reset your application's own base styles:",
  use: "Use a component",
  useIntro: "Everything is a named export from the package root:",
  server: "Server Components",
  serverBody:
    'The package ships its own `"use client"` boundaries, so interactive components work inside a React Server Component without wrapping them yourself. You can render `Dialog`, `Field` or `Input` straight from a server page.',
  overriding: "Overriding styles",
  overridingClass:
    "Every component accepts `className`, merged with `tailwind-merge`. Conflicting utilities replace the component's own defaults instead of fighting them in the cascade:",
  overridingSlot:
    "Each part of a compound component also carries a `data-slot` attribute, listed in its API reference, so you can target it from outside:",
  page: "Start from a page",
  pageBody:
    "The kit goes past single components. Four organisms are ready-made sections of an application, published with the rest: [AppShell](/components/app-shell), [CommandMenu](/components/command-menu), [PageHeader](/components/page-header) and [EmptyState](/components/empty-state). The templates are whole pages built from them, on this site only: a [dashboard](/templates/dashboard), a [CRUD list](/templates/projects), [settings](/templates/settings), the four pages of [signing in](/templates/sign-in), a [record's detail](/templates/record-detail), [team and roles](/templates/team) and [billing](/templates/billing). This site is one too: its frame is an `AppShell` and its search a `CommandMenu`.",
};

const es: typeof en = {
  install: "Instalación",
  requires:
    "Requiere React 19 y, para el camino con Tailwind, Tailwind CSS 4.3 o posterior. El kit declara cada color una sola vez con `light-dark()`, así que necesita un navegador que lo tenga: Chrome y Edge 123, Firefox 120, Safari 17.5; todos desde mayo de 2024.",
  popups: "Ventanas emergentes",
  popupsBody:
    "Los diálogos, los menús y los tooltips se dibujan dentro de `<body>`. Dale al elemento donde se dibuja tu aplicación un contexto de apilamiento propio, como recomienda Base UI, para que un `z-index` de tu página nunca se pinte encima de ellos:",
  styles: "Configura los estilos",
  stylesIntro:
    "Elige uno de los dos caminos. Los dos dan el mismo resultado; el primero produce menos CSS.",
  withTailwind: "Con Tailwind CSS v4",
  withTailwindIntro:
    "Importa los tokens y apunta Tailwind al paquete, para que tu propia compilación emita solo las utilidades que estos componentes realmente dibujan:",
  withTailwindAfter:
    "Los tokens agregan utilidades de color (`bg-surface`, `text-fg-muted`, …) y no redefinen ninguna de las de Tailwind, así que el `rounded-md` o el `text-sm` de tu marcado conserva su valor. Para que los componentes calcen con un sistema de diseño que ya tienes, redefine las propiedades `--ui-*` una sola vez: en [Personalización](/guides/customization) puedes probarlo aquí mismo, y [Adopción en una app existente](/guides/adoption) recorre el puente paso a paso.",
  withoutTailwind: "Sin Tailwind",
  withoutTailwindIntro:
    "Importa en su lugar la hoja de estilos precompilada. Viene sin preflight, así que no reinicia los estilos base de tu aplicación:",
  use: "Usa un componente",
  useIntro: "Todo es un export con nombre desde la raíz del paquete:",
  server: "Server Components",
  serverBody:
    'El paquete trae sus propios límites `"use client"`, así que los componentes interactivos funcionan dentro de un React Server Component sin que tengas que envolverlos. Puedes dibujar `Dialog`, `Field` o `Input` directamente desde una página de servidor.',
  overriding: "Sobrescribir estilos",
  overridingClass:
    "Todos los componentes aceptan `className`, que se combina con `tailwind-merge`. Las utilidades en conflicto reemplazan los valores por defecto del componente en vez de pelear con ellos en la cascada:",
  overridingSlot:
    "Cada parte de un componente compuesto lleva además un atributo `data-slot`, listado en su referencia de API, para que puedas apuntarle desde fuera:",
  page: "Parte desde una página",
  pageBody:
    "El kit va más allá de los componentes sueltos. Cuatro organismos son secciones de una aplicación ya armadas, publicadas con el resto: [AppShell](/components/app-shell), [CommandMenu](/components/command-menu), [PageHeader](/components/page-header) y [EmptyState](/components/empty-state). Las plantillas son páginas completas construidas con ellos, solo en este sitio: un [panel](/templates/dashboard), un [listado CRUD](/templates/projects), la [configuración](/templates/settings), las cuatro páginas de [inicio de sesión](/templates/sign-in), el [detalle de un registro](/templates/record-detail), [equipo y roles](/templates/team) y [facturación](/templates/billing). Este sitio también es una: su marco es un `AppShell` y su buscador un `CommandMenu`.",
};

const COPY = { en, es };

export function GettingStartedGuide() {
  const t = useCopy(COPY);
  return (
    <Guide slug="getting-started">
      <H2 id="install">{t.install}</H2>
      <CodeBlock {...install} />
      <Text>{t.requires}</Text>

      <H2 id="set-up-the-styles">{t.styles}</H2>
      <Text>{t.stylesIntro}</Text>

      <H3 id="with-tailwind-css-v4">{t.withTailwind}</H3>
      <Text>{t.withTailwindIntro}</Text>
      <CodeBlock {...tailwind} />
      <Text>{t.withTailwindAfter}</Text>

      <H3 id="without-tailwind">{t.withoutTailwind}</H3>
      <Text>{t.withoutTailwindIntro}</Text>
      <CodeBlock {...precompiled} />

      <H3 id="popups">{t.popups}</H3>
      <Text>{t.popupsBody}</Text>
      <CodeBlock {...root} />

      <H2 id="use-a-component">{t.use}</H2>
      <Text>{t.useIntro}</Text>
      <CodeBlock {...first} />

      <H2 id="server-components">{t.server}</H2>
      <Text>{t.serverBody}</Text>

      <H2 id="overriding-styles">{t.overriding}</H2>
      <Text>{t.overridingClass}</Text>
      <CodeBlock {...overrideClass} />
      <Text>{t.overridingSlot}</Text>
      <CodeBlock {...overrideSlot} />

      <H2 id="start-from-a-page">{t.page}</H2>
      <Text>{t.pageBody}</Text>
    </Guide>
  );
}
