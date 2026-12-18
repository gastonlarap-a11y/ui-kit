import type { ReactNode } from "react";

import type { Locale } from "../lib/settings.js";

/**
 * The interface's own words. English is the shape; Spanish is typed against it, so a
 * key that exists in one and not in the other does not compile.
 *
 * A sentence with something inside it — a path, a component's name, a piece of code —
 * is a function, because the two languages do not put it in the same place.
 */
const en = {
  sections: {
    Guides: "Guides",
    Atoms: "Atoms",
    Molecules: "Molecules",
    Organisms: "Organisms",
    Templates: "Templates",
  },
  frame: {
    documentation: "Documentation",
    openNavigation: "Open navigation",
    youAreHere: "You are here",
    search: "Search",
    searchLabel: "Search the documentation",
    searchPlaceholder: "Search guides, components and templates…",
    searchEmpty: "Nothing matches that.",
    toLight: "Switch to the light scheme",
    toDark: "Switch to the dark scheme",
    source: "Source on GitHub",
    preferences: "Preferences",
    brand: "Brand",
    brands: { blue: "Blue", green: "Green", purple: "Purple" },
    useBrand: (brand: string) => `Use the ${brand.toLowerCase()} brand`,
    scheme: "Colour scheme",
    schemes: { light: "Light", dark: "Dark", system: "System" },
    direction: "Direction",
    directions: { ltr: "Left to right", rtl: "Right to left" },
    language: "Language",
    pager: "More pages",
    previous: "Previous",
    next: "Next",
  },
  /** How each language names itself, and how the search offers it. */
  languages: {
    en: { name: "English", command: "Read in English" },
    es: { name: "Español", command: "Leer en español" },
  },
  component: {
    examples: "Examples",
    keyboard: "Keyboard",
    keyboardIntro:
      "Each of these is pressed by the component's own tests, so the table cannot promise a key that does nothing.",
    key: "Key",
    action: "What it does",
    api: "API reference",
    exports: "Also exported",
    onThisPage: "On this page",
    renders: "Renders",
    alsoTakes: (element: ReactNode): ReactNode => (
      <>Also takes every attribute of {element}.</>
    ),
    prop: "Prop",
    type: "Type",
    default: "Default",
    required: "required",
    propsOf: (part: string) => `Props of ${part}`,
  },
  example: {
    framed: "This example runs in a frame of its own.",
    frameTitle: (title: string) => `${title} example`,
  },
  code: {
    copy: "Copy code",
    copied: "Copied",
    failed: "Copy failed",
  },
  failed: {
    page: "This page could not be shown",
    example: "This example could not be shown",
    exampleSource: "The source of this example could not be shown",
    template: "This template could not be shown",
    templateSource: "The source of this template could not be shown",
  },
  notFound: {
    title: "There is no page here",
    body: (path: ReactNode): ReactNode => (
      <>
        Nothing is published at {path}. It may have moved when the documentation
        left Storybook.
      </>
    ),
    back: "Back to the start",
  },
  template: {
    openFullScreen: "Open full screen",
    intro: (pkg: ReactNode): ReactNode => (
      <>
        Written against {pkg} exactly as your application would write it. Copy
        the file, replace the data, and keep the states it already handles.
      </>
    ),
    preview: "Preview",
    code: "Code",
    previewWidth: "Preview width",
    widths: { phone: "Phone", tablet: "Tablet", desktop: "Desktop" },
    framed: "This template runs in a frame of its own.",
    frameTitle: (title: string) => `${title} template`,
  },
  home: {
    badge: (count: number) => `${count} components · WCAG 2.2 AA`,
    headline: "Components that take the shape of your product",
    lede: "Measured for contrast in every theme, and restyled through CSS custom properties instead of class overrides.",
    getStarted: "Get started",
    customize: "Customize it live",
    reasons: [
      {
        title: "Tested, not claimed",
        body: "Every component runs in a real browser as an interaction test and an axe audit pinned to WCAG 2.2 AA, in three brands and both colour schemes.",
      },
      {
        title: "It adapts to your design",
        body: "Colours, radii, type and control heights are --ui-* custom properties. Restate them once and every component follows.",
      },
      {
        title: "It stays out of your way",
        body: "No font family, no icon dependency, no CSS reset. ESM-only, tree-shakeable, with its client boundaries intact for Server Components.",
      },
    ],
    templatesIntro:
      "Whole pages written against the package exactly as your application would write them, with loading, empty, error and success included.",
    showcase: {
      label: "A sample of the components",
      title: "Deploy to production",
      description: "Build 482 passed every check.",
      summary: "Summary",
      options: "Options",
      pushed: "pushed 3 commits",
      ready: "Ready",
      rollout: "Rollout",
      releaseName: "Release name",
      notify: "Notify the team",
      migrations: "Run migrations first",
      deploy: "Deploy",
      preview: "Preview",
      cancel: "Cancel",
    },
  },
};

export type Messages = typeof en;

const es: Messages = {
  sections: {
    Guides: "Guías",
    Atoms: "Átomos",
    Molecules: "Moléculas",
    Organisms: "Organismos",
    Templates: "Plantillas",
  },
  frame: {
    documentation: "Documentación",
    openNavigation: "Abrir la navegación",
    youAreHere: "Estás aquí",
    search: "Buscar",
    searchLabel: "Buscar en la documentación",
    searchPlaceholder: "Busca guías, componentes y plantillas…",
    searchEmpty: "Nada coincide con eso.",
    toLight: "Cambiar al esquema claro",
    toDark: "Cambiar al esquema oscuro",
    source: "Código fuente en GitHub",
    preferences: "Preferencias",
    brand: "Marca",
    brands: { blue: "Azul", green: "Verde", purple: "Morado" },
    useBrand: (brand: string) => `Usar la marca ${brand.toLowerCase()}`,
    scheme: "Esquema de color",
    schemes: { light: "Claro", dark: "Oscuro", system: "Sistema" },
    direction: "Dirección",
    directions: { ltr: "Izquierda a derecha", rtl: "Derecha a izquierda" },
    language: "Idioma",
    pager: "Más páginas",
    previous: "Anterior",
    next: "Siguiente",
  },
  languages: en.languages,
  component: {
    examples: "Ejemplos",
    keyboard: "Teclado",
    keyboardIntro:
      "Cada una de estas teclas la pulsan los tests del propio componente, así que la tabla no puede prometer una tecla que no hace nada.",
    key: "Tecla",
    action: "Qué hace",
    api: "Referencia de API",
    exports: "También se exporta",
    onThisPage: "En esta página",
    renders: "Dibuja",
    alsoTakes: (element: ReactNode): ReactNode => (
      <>También acepta todos los atributos de {element}.</>
    ),
    prop: "Prop",
    type: "Tipo",
    default: "Por defecto",
    required: "obligatoria",
    propsOf: (part: string) => `Props de ${part}`,
  },
  example: {
    framed: "Este ejemplo corre en un marco propio.",
    frameTitle: (title: string) => `Ejemplo: ${title}`,
  },
  code: {
    copy: "Copiar código",
    copied: "Copiado",
    failed: "No se pudo copiar",
  },
  failed: {
    page: "No se pudo mostrar esta página",
    example: "No se pudo mostrar este ejemplo",
    exampleSource: "No se pudo mostrar el código de este ejemplo",
    template: "No se pudo mostrar esta plantilla",
    templateSource: "No se pudo mostrar el código de esta plantilla",
  },
  notFound: {
    title: "Aquí no hay ninguna página",
    body: (path: ReactNode): ReactNode => (
      <>
        No hay nada publicado en {path}. Puede que se haya movido cuando la
        documentación dejó Storybook.
      </>
    ),
    back: "Volver al inicio",
  },
  template: {
    openFullScreen: "Abrir a pantalla completa",
    intro: (pkg: ReactNode): ReactNode => (
      <>
        Escrita contra {pkg} tal como la escribiría tu aplicación. Copia el
        archivo, reemplaza los datos y conserva los estados que ya maneja. La
        página en sí está en inglés: es código para copiar.
      </>
    ),
    preview: "Vista previa",
    code: "Código",
    previewWidth: "Ancho de la vista previa",
    widths: { phone: "Teléfono", tablet: "Tableta", desktop: "Escritorio" },
    framed: "Esta plantilla corre en un marco propio.",
    frameTitle: (title: string) => `Plantilla: ${title}`,
  },
  home: {
    badge: (count: number) => `${count} componentes · WCAG 2.2 AA`,
    headline: "Componentes que toman la forma de tu producto",
    lede: "Con el contraste medido en cada tema, y un aspecto que se cambia con propiedades CSS en vez de sobrescribir clases.",
    getStarted: "Empezar",
    customize: "Personalízalo en vivo",
    reasons: [
      {
        title: "Probado, no prometido",
        body: "Cada componente corre en un navegador real como test de interacción y como auditoría axe fijada a WCAG 2.2 AA, en tres marcas y los dos esquemas de color.",
      },
      {
        title: "Se adapta a tu diseño",
        body: "Colores, radios, tipografía y alturas de los controles son propiedades --ui-*. Redefínelas una vez y todos los componentes las siguen.",
      },
      {
        title: "No se mete en tu camino",
        body: "Sin familia tipográfica, sin dependencia de iconos, sin reset de CSS. Solo ESM, con tree-shaking, y con sus límites de cliente intactos para Server Components.",
      },
    ],
    templatesIntro:
      "Páginas completas escritas contra el paquete tal como las escribiría tu aplicación, con carga, vacío, error y éxito incluidos.",
    showcase: {
      label: "Una muestra de los componentes",
      title: "Desplegar a producción",
      description: "La compilación 482 pasó todas las verificaciones.",
      summary: "Resumen",
      options: "Opciones",
      pushed: "subió 3 commits",
      ready: "Listo",
      rollout: "Despliegue",
      releaseName: "Nombre de la versión",
      notify: "Avisar al equipo",
      migrations: "Ejecutar las migraciones primero",
      deploy: "Desplegar",
      preview: "Vista previa",
      cancel: "Cancelar",
    },
  },
};

export const MESSAGES: Readonly<Record<Locale, Messages>> = { en, es };
