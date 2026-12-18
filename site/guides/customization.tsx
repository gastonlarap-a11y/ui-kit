import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Field,
  FieldDescription,
  FieldLabel,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  Slider,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
  Toggle,
  ToggleGroup,
} from "@galarap/ui";
import { useEffect, useState } from "react";

import { CodeBlock } from "../lib/code.js";
import * as effectsGlass from "../snippets/effects-glass.css?highlight";
import { useCopy } from "../lib/i18n.js";
import { H2, Text } from "../lib/prose.js";
import { Guide } from "./guide.js";

const en = {
  intro:
    "Everything that decides how a component looks is a `--ui-*` custom property with a default. An application restates the ones it wants, once, and every component follows: no class to override, no component to wrap. Try it here, then copy the result.",
  tryIt: "Try it",
  preset: "Preset",
  presets: {
    default: "Default",
    classic: "Classic",
    compact: "Compact",
    soft: "Soft",
    sharp: "Sharp",
  },
  siteWide: "Apply to this whole site",
  groups: {
    radius: "Radius",
    height: "Control height",
    type: "Type size",
    motion: "Motion",
    borders: "Borders and focus",
    states: "Weight and states",
    padding: "Control padding",
    indicators: "Indicators",
    surfaces: "Surfaces",
    lists: "Lists and tables",
  },
  labels: {
    "--ui-radius-sm": "Small",
    "--ui-radius-md": "Medium",
    "--ui-radius-lg": "Large",
    "--ui-control-height-sm": "Small",
    "--ui-control-height-md": "Medium",
    "--ui-control-height-lg": "Large",
    "--ui-text-xs": "Extra small",
    "--ui-text-sm": "Small",
    "--ui-text-base": "Base",
    "--ui-duration-fast": "Fast",
    "--ui-duration-base": "Base",
    "--ui-border-width": "Border",
    "--ui-border-width-thick": "Heavy border",
    "--ui-focus-ring-width": "Focus ring",
    "--ui-focus-ring-offset": "Focus ring offset",
    "--ui-font-weight-medium": "Medium weight",
    "--ui-font-weight-semibold": "Semibold weight",
    "--ui-disabled-opacity": "Disabled opacity",
    "--ui-hover-opacity": "Hover opacity of a filled button",
    "--ui-press-offset": "Press offset",
    "--ui-control-padding-sm": "Field, small",
    "--ui-control-padding-md": "Field, medium",
    "--ui-control-padding-lg": "Field, large",
    "--ui-button-padding-sm": "Button, small",
    "--ui-button-padding-md": "Button, medium",
    "--ui-button-padding-lg": "Button, large",
    "--ui-control-gap": "Glyph to label",
    "--ui-icon-size": "Glyph",
    "--ui-indicator-size": "Checkbox and radio",
    "--ui-switch-width": "Switch width",
    "--ui-switch-height": "Switch height",
    "--ui-surface-padding": "Card and dialog padding",
    "--ui-surface-gap": "Card and dialog gap",
    "--ui-popover-padding": "Popover and alert padding",
    "--ui-popup-padding": "Around a list",
    "--ui-item-padding-x": "Item, inline",
    "--ui-item-padding-y": "Item, block",
    "--ui-cell-padding-x": "Table cell, inline",
    "--ui-cell-padding-y": "Table cell, block",
    "--ui-badge-padding-x": "Badge, inline",
    "--ui-badge-padding-y": "Badge, block",
  },
  preview: {
    invite: "Invite a teammate",
    inviteBody: "They get access as soon as they accept.",
    email: "Email",
    emailHelp: "We only use it to send the invitation.",
    role: "Role",
    roles: { viewer: "Viewer", editor: "Editor", admin: "Admin" },
    welcome: "Send a welcome message",
    send: "Send invitation",
    cancel: "Cancel",
    small: "Small",
    medium: "Medium",
    large: "Large",
    disabled: "Disabled",
    new: "New",
    active: "Active",
    usage: "Usage",
    billing: "Billing",
    usageBody: "Requests and build minutes this month.",
    billingBody: "Invoices and payment method.",
    updates: "Product updates",
    maintenance: "Scheduled maintenance",
    maintenanceBody: "Read-only on Sunday from 02:00 UTC.",
    plan: "Plan",
    seats: "Seats",
  },
  classic: "The classic look",
  classicBody: `Up to 0.10 the kit drew rounder corners, controls on a soft shadow that moved a pixel when pressed, wider buttons and cards, and tighter table rows. Nothing was removed: that look is the **Classic** preset above, nine values and one shadow. No colour changed, so every ratio in [Tokens and contrast](/guides/tokens) is the same in both.

An application that wants to keep it pastes this once, after the kit's import.`,
  effects: "Blur and translucency",
  effectsBody:
    "Off unless you ask. What floats — a dialog, a popover, a menu, a toast — and the veil behind a modal filter nothing behind them; only the bar of `AppShell` blurs what scrolls under it, at 85% of the canvas. Each is a property that takes a `backdrop-filter` value: `--ui-overlay-backdrop`, `--ui-scrim-backdrop` and `--ui-bar-backdrop`, with `--ui-bar-opacity` beside the last. Frosted popups are a filter and a surface the page shows through:",
  effectsNote:
    'The contrast the kit measures is against the opaque surface: once it is translucent, what shows through is yours to check. The media query gives solid surfaces back where the browser reports that preference, which Chrome and Edge do today. A bar with no effect at all is `--ui-bar-backdrop: none` with `--ui-bar-opacity: 100%`. To filter one part only, pass it a class: `className="backdrop-blur-sm"` replaces the property there.',
  where: "Where it goes",
  whereBody: `Paste the block after the kit's import, so it wins on order. The properties are plain declarations on \`:root\`; restated on any other element they apply to that subtree, which is how the preview above changes without the rest of the page. Popups render into \`<body>\` and read the document's values: turn on **Apply to this whole site** to see the select's list follow.

Colour works the same way. Pointing \`--ui-accent\`, \`--ui-surface\` and the rest at a palette you already have is covered in [Adopting in an existing app](/guides/adoption), and [Tokens and contrast](/guides/tokens) measures the result.`,
};

const es: typeof en = {
  intro:
    "Todo lo que decide cómo se ve un componente es una propiedad `--ui-*` con un valor por defecto. Una aplicación redefine las que quiere, una sola vez, y todos los componentes las siguen: sin clases que sobrescribir, sin componentes que envolver. Pruébalo aquí y luego copia el resultado.",
  tryIt: "Pruébalo",
  preset: "Estilo predefinido",
  presets: {
    default: "Por defecto",
    classic: "Clásico",
    compact: "Compacto",
    soft: "Suave",
    sharp: "Recto",
  },
  siteWide: "Aplicar a todo este sitio",
  groups: {
    radius: "Radio",
    height: "Altura de los controles",
    type: "Tamaño del texto",
    motion: "Movimiento",
    borders: "Bordes y foco",
    states: "Peso y estados",
    padding: "Relleno de los controles",
    indicators: "Indicadores",
    surfaces: "Superficies",
    lists: "Listas y tablas",
  },
  labels: {
    "--ui-radius-sm": "Pequeño",
    "--ui-radius-md": "Mediano",
    "--ui-radius-lg": "Grande",
    "--ui-control-height-sm": "Pequeña",
    "--ui-control-height-md": "Mediana",
    "--ui-control-height-lg": "Grande",
    "--ui-text-xs": "Muy pequeño",
    "--ui-text-sm": "Pequeño",
    "--ui-text-base": "Base",
    "--ui-duration-fast": "Rápido",
    "--ui-duration-base": "Base",
    "--ui-border-width": "Borde",
    "--ui-border-width-thick": "Borde grueso",
    "--ui-focus-ring-width": "Anillo de foco",
    "--ui-focus-ring-offset": "Separación del anillo de foco",
    "--ui-font-weight-medium": "Peso medio",
    "--ui-font-weight-semibold": "Peso seminegrita",
    "--ui-disabled-opacity": "Opacidad al deshabilitar",
    "--ui-hover-opacity": "Opacidad de un botón relleno bajo el puntero",
    "--ui-press-offset": "Desplazamiento al presionar",
    "--ui-control-padding-sm": "Campo, pequeño",
    "--ui-control-padding-md": "Campo, mediano",
    "--ui-control-padding-lg": "Campo, grande",
    "--ui-button-padding-sm": "Botón, pequeño",
    "--ui-button-padding-md": "Botón, mediano",
    "--ui-button-padding-lg": "Botón, grande",
    "--ui-control-gap": "Del glifo a la etiqueta",
    "--ui-icon-size": "Glifo",
    "--ui-indicator-size": "Casilla y botón de opción",
    "--ui-switch-width": "Ancho del interruptor",
    "--ui-switch-height": "Alto del interruptor",
    "--ui-surface-padding": "Relleno de tarjeta y diálogo",
    "--ui-surface-gap": "Separación en tarjeta y diálogo",
    "--ui-popover-padding": "Relleno de popover y alerta",
    "--ui-popup-padding": "Alrededor de una lista",
    "--ui-item-padding-x": "Elemento, en línea",
    "--ui-item-padding-y": "Elemento, en bloque",
    "--ui-cell-padding-x": "Celda de tabla, en línea",
    "--ui-cell-padding-y": "Celda de tabla, en bloque",
    "--ui-badge-padding-x": "Badge, en línea",
    "--ui-badge-padding-y": "Badge, en bloque",
  },
  preview: {
    invite: "Invita a alguien del equipo",
    inviteBody: "Tendrá acceso en cuanto acepte.",
    email: "Correo",
    emailHelp: "Solo lo usamos para enviar la invitación.",
    role: "Rol",
    roles: { viewer: "Lector", editor: "Editor", admin: "Administrador" },
    welcome: "Enviar un mensaje de bienvenida",
    send: "Enviar invitación",
    cancel: "Cancelar",
    small: "Pequeño",
    medium: "Mediano",
    large: "Grande",
    disabled: "Deshabilitado",
    new: "Nuevo",
    active: "Activo",
    usage: "Uso",
    billing: "Facturación",
    usageBody: "Solicitudes y minutos de compilación de este mes.",
    billingBody: "Facturas y medio de pago.",
    updates: "Novedades del producto",
    maintenance: "Mantenimiento programado",
    maintenanceBody: "Solo lectura el domingo desde las 02:00 UTC.",
    plan: "Plan",
    seats: "Cupos",
  },
  classic: "El aspecto clásico",
  classicBody: `Hasta la 0.10 el kit dibujaba esquinas más redondas, controles sobre una sombra suave que se movían un píxel al presionarlos, botones y tarjetas más anchos y filas de tabla más apretadas. No se quitó nada: ese aspecto es el estilo **Clásico** de arriba, nueve valores y una sombra. Ningún color cambió, así que cada razón de [Tokens y contraste](/guides/tokens) es la misma en los dos.

Una aplicación que quiera conservarlo pega esto una sola vez, después del import del kit.`,
  effects: "Desenfoque y transparencia",
  effectsBody:
    "Apagados salvo que los pidas. Lo que flota —un diálogo, un popover, un menú, un toast— y el velo detrás de un modal no filtran nada de lo que tienen detrás; solo la barra de `AppShell` desenfoca lo que pasa por debajo, al 85% del lienzo. Cada uno es una propiedad que recibe un valor de `backdrop-filter`: `--ui-overlay-backdrop`, `--ui-scrim-backdrop` y `--ui-bar-backdrop`, con `--ui-bar-opacity` junto a la última. Unos popups esmerilados son un filtro y una superficie que deja ver la página:",
  effectsNote:
    'El contraste que mide el kit es contra la superficie opaca: una vez que es translúcida, lo que se ve a través te toca comprobarlo a ti. La media query devuelve superficies sólidas donde el navegador informa esa preferencia, cosa que hoy hacen Chrome y Edge. Una barra sin ningún efecto es `--ui-bar-backdrop: none` con `--ui-bar-opacity: 100%`. Para filtrar una sola parte, pásale una clase: `className="backdrop-blur-sm"` reemplaza allí a la propiedad.',
  where: "Dónde va",
  whereBody: `Pega el bloque después del import del kit, para que gane por orden. Las propiedades son declaraciones simples en \`:root\`; redefinidas en cualquier otro elemento se aplican a ese subárbol, que es como la vista previa de arriba cambia sin el resto de la página. Los popups se dibujan dentro de \`<body>\` y leen los valores del documento: activa **Aplicar a todo este sitio** para ver que la lista del select también los sigue.

El color funciona igual. Apuntar \`--ui-accent\`, \`--ui-surface\` y los demás a una paleta que ya tienes se explica en [Adopción en una app existente](/guides/adoption), y [Tokens y contraste](/guides/tokens) mide el resultado.`,
};

const COPY = { en, es };

type Token = keyof (typeof en)["labels"];
type GroupId = keyof (typeof en)["groups"];
type PresetId = keyof (typeof en)["presets"];

/**
 * The live editor. It is driven by this list and by nothing else: a property added to
 * `tokens.css` becomes adjustable here by adding one line and its name in both
 * languages, and its starting value is read from the document, never repeated.
 */
interface Control {
  token: Token;
  /** Empty for a plain number: a font weight, an opacity. */
  unit: "px" | "ms" | "";
  min: number;
  max: number;
  step?: number;
}

const px = (token: Token, min: number, max: number): Control => ({
  token,
  unit: "px",
  min,
  max,
});
const ms = (token: Token, max: number): Control => ({
  token,
  unit: "ms",
  min: 0,
  max,
});
const plain = (
  token: Token,
  min: number,
  max: number,
  step: number,
): Control => ({ token, unit: "", min, max, step });

const GROUPS: readonly { id: GroupId; controls: readonly Control[] }[] = [
  {
    id: "radius",
    controls: [
      px("--ui-radius-sm", 0, 24),
      px("--ui-radius-md", 0, 24),
      px("--ui-radius-lg", 0, 32),
    ],
  },
  {
    id: "height",
    controls: [
      px("--ui-control-height-sm", 24, 48),
      px("--ui-control-height-md", 24, 56),
      px("--ui-control-height-lg", 32, 64),
    ],
  },
  {
    id: "type",
    controls: [
      px("--ui-text-xs", 10, 16),
      px("--ui-text-sm", 11, 18),
      px("--ui-text-base", 13, 20),
    ],
  },
  {
    id: "motion",
    controls: [ms("--ui-duration-fast", 400), ms("--ui-duration-base", 600)],
  },
  {
    id: "borders",
    controls: [
      px("--ui-border-width", 0, 4),
      px("--ui-border-width-thick", 1, 6),
      px("--ui-focus-ring-width", 1, 6),
      px("--ui-focus-ring-offset", 0, 6),
    ],
  },
  {
    id: "states",
    controls: [
      plain("--ui-font-weight-medium", 400, 700, 100),
      plain("--ui-font-weight-semibold", 500, 800, 100),
      plain("--ui-disabled-opacity", 0.2, 0.8, 0.05),
      plain("--ui-hover-opacity", 0.6, 1, 0.05),
      px("--ui-press-offset", 0, 3),
    ],
  },
  {
    id: "padding",
    controls: [
      px("--ui-control-padding-sm", 4, 24),
      px("--ui-control-padding-md", 4, 24),
      px("--ui-control-padding-lg", 4, 32),
      px("--ui-button-padding-sm", 4, 24),
      px("--ui-button-padding-md", 4, 32),
      px("--ui-button-padding-lg", 4, 40),
      px("--ui-control-gap", 2, 16),
      px("--ui-icon-size", 12, 24),
    ],
  },
  {
    id: "indicators",
    controls: [
      px("--ui-indicator-size", 14, 28),
      px("--ui-switch-width", 28, 56),
      px("--ui-switch-height", 16, 32),
    ],
  },
  {
    id: "surfaces",
    controls: [
      px("--ui-surface-padding", 8, 40),
      px("--ui-surface-gap", 4, 32),
      px("--ui-popover-padding", 4, 32),
    ],
  },
  {
    id: "lists",
    controls: [
      px("--ui-popup-padding", 0, 12),
      px("--ui-item-padding-x", 4, 20),
      px("--ui-item-padding-y", 2, 16),
      px("--ui-cell-padding-x", 4, 24),
      px("--ui-cell-padding-y", 2, 20),
      px("--ui-badge-padding-x", 2, 16),
      px("--ui-badge-padding-y", 0, 8),
    ],
  },
];

const CONTROLS = GROUPS.flatMap((group) => group.controls);

type Values = Record<string, number>;

interface Preset {
  id: PresetId;
  values: Values;
  /** What no slider can say: a property whose value is a keyword, not a number. */
  extra?: Readonly<Record<string, string>>;
}

/**
 * The look the kit drew up to 0.10: rounder corners, controls on a soft shadow that
 * travel a pixel when pressed, wider buttons and cards, tighter table rows. The values
 * are written out because they are no longer what the document resolves.
 */
const CLASSIC: Preset = {
  id: "classic",
  values: {
    "--ui-radius-sm": 8,
    "--ui-radius-md": 10,
    "--ui-radius-lg": 14,
    "--ui-press-offset": 1,
    "--ui-button-padding-md": 16,
    "--ui-button-padding-lg": 24,
    "--ui-surface-padding": 24,
    "--ui-cell-padding-x": 12,
    "--ui-cell-padding-y": 8,
  },
  extra: { "--ui-control-shadow": "var(--ui-shadow-sm)" },
};

/** A whole look, as the properties it restates. What it leaves out stays the default. */
const PRESETS: readonly Preset[] = [
  { id: "default", values: {} },
  CLASSIC,
  {
    id: "compact",
    values: {
      "--ui-radius-sm": 4,
      "--ui-radius-md": 6,
      "--ui-radius-lg": 8,
      "--ui-control-height-sm": 28,
      "--ui-control-height-md": 32,
      "--ui-control-height-lg": 40,
      "--ui-text-sm": 13,
      "--ui-text-base": 15,
      "--ui-control-padding-sm": 8,
      "--ui-control-padding-md": 10,
      "--ui-control-padding-lg": 12,
      "--ui-button-padding-sm": 10,
      "--ui-button-padding-md": 12,
      "--ui-button-padding-lg": 16,
      "--ui-indicator-size": 16,
      "--ui-switch-width": 32,
      "--ui-switch-height": 20,
      "--ui-surface-padding": 16,
      "--ui-surface-gap": 12,
      "--ui-popover-padding": 12,
      "--ui-cell-padding-x": 8,
      "--ui-cell-padding-y": 6,
    },
  },
  {
    id: "soft",
    values: {
      "--ui-radius-sm": 10,
      "--ui-radius-md": 14,
      "--ui-radius-lg": 22,
      "--ui-control-height-md": 40,
      "--ui-control-height-lg": 48,
    },
  },
  {
    id: "sharp",
    values: {
      "--ui-radius-sm": 0,
      "--ui-radius-md": 0,
      "--ui-radius-lg": 0,
      "--ui-border-width-thick": 3,
    },
  },
];

type Declaration = readonly [token: string, value: string];

const rule = (selector: string, declarations: readonly Declaration[]) =>
  `${selector} {\n${declarations.map(([token, value]) => `  ${token}: ${value};`).join("\n")}\n}`;

/**
 * The block to paste: one rule on `:root`. A value that points at a scheme token —
 * `var(--ui-shadow-sm)` — goes there too: that token's colour is a `light-dark()`, which
 * resolves on the control that draws it, so a nested `.dark` gets its own.
 */
function stylesheet(declarations: readonly Declaration[]): string {
  return rule(":root", declarations);
}

/** A slider lands on 0.30000000000000004; a stylesheet says 0.3. */
const tidy = (value: number) => Math.round(value * 100) / 100;

/** What the document resolves each property to before anything is restated, in px or ms. */
function readDefaults(): Values {
  const style = getComputedStyle(document.documentElement);
  const rem = Number.parseFloat(style.fontSize) || 16;
  const defaults: Values = {};
  for (const control of CONTROLS) {
    const raw = style.getPropertyValue(control.token).trim();
    const number = Number.parseFloat(raw);
    if (Number.isNaN(number)) {
      throw new Error(`${control.token} is not defined: got "${raw}"`);
    }
    defaults[control.token] = raw.endsWith("rem") ? number * rem : number;
  }
  return defaults;
}

const ROLES = ["viewer", "editor", "admin"] as const;

function Preview() {
  const t = useCopy(COPY).preview;
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle level={3}>{t.invite}</CardTitle>
          <CardDescription>{t.inviteBody}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Field name="email">
            <FieldLabel>{t.email}</FieldLabel>
            <Input type="email" placeholder="ada@example.com" />
            <FieldDescription>{t.emailHelp}</FieldDescription>
          </Field>
          <Field name="role">
            <FieldLabel>{t.role}</FieldLabel>
            <Select
              defaultValue="editor"
              items={ROLES.map((role) => ({
                value: role,
                label: t.roles[role],
              }))}
            >
              <SelectTrigger />
              <SelectContent>
                {ROLES.map((role) => (
                  <SelectItem key={role} value={role}>
                    {t.roles[role]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <label className="flex items-center gap-2 text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg">
            <Checkbox name="notify" defaultChecked />
            {t.welcome}
          </label>
        </CardContent>
        <CardFooter>
          <Button>{t.send}</Button>
          <Button variant="ghost">{t.cancel}</Button>
        </CardFooter>
      </Card>

      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm">{t.small}</Button>
          <Button variant="outline">{t.medium}</Button>
          <Button variant="danger" size="lg">
            {t.large}
          </Button>
          <Button variant="outline" disabled>
            {t.disabled}
          </Button>
          <Badge variant="accent">{t.new}</Badge>
          <Badge variant="success">{t.active}</Badge>
        </div>
        <Tabs defaultValue="usage">
          <TabsList>
            <TabsTab value="usage">{t.usage}</TabsTab>
            <TabsTab value="billing">{t.billing}</TabsTab>
          </TabsList>
          <TabsPanel value="usage">{t.usageBody}</TabsPanel>
          <TabsPanel value="billing">{t.billingBody}</TabsPanel>
        </Tabs>
        <label className="flex items-center gap-3 text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg">
          <Switch name="updates" defaultChecked />
          {t.updates}
        </label>
        <Alert variant="info">
          <AlertTitle>{t.maintenance}</AlertTitle>
          <AlertDescription>{t.maintenanceBody}</AlertDescription>
        </Alert>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t.plan}</TableHead>
              <TableHead className="text-end">{t.seats}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>Team</TableCell>
              <TableCell className="text-end tabular-nums">12</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Business</TableCell>
              <TableCell className="text-end tabular-nums">40</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

export function CustomizationGuide() {
  const [defaults] = useState(readDefaults);
  const [changed, setChanged] = useState<Values>({});
  const [extra, setExtra] = useState<Readonly<Record<string, string>>>({});
  const [siteWide, setSiteWide] = useState(false);
  const t = useCopy(COPY);

  /* Only what differs from the default is restated, as it would be in an application. */
  const overrides = Object.entries(changed).filter(
    ([token, value]) => value !== defaults[token],
  );
  const unitOf = (token: string) =>
    CONTROLS.find((control) => control.token === token)?.unit ?? "px";
  const numeric = overrides.map(
    ([token, value]) => [token, `${tidy(value)}${unitOf(token)}`] as const,
  );
  const declarations = [...numeric, ...Object.entries(extra)];
  const css =
    declarations.length === 0
      ? "/* Move a slider: the properties you change are listed here. */"
      : stylesheet(declarations);
  const preset = PRESETS.find(
    (candidate) =>
      Object.keys(candidate.values).length === overrides.length &&
      overrides.every(([token, value]) => candidate.values[token] === value) &&
      JSON.stringify(candidate.extra ?? {}) === JSON.stringify(extra),
  );
  const classic = stylesheet([
    ...Object.entries(CLASSIC.values).map(
      ([token, value]) => [token, `${value}${unitOf(token)}`] as const,
    ),
    ...Object.entries(CLASSIC.extra ?? {}),
  ]);

  const serialized = JSON.stringify(declarations);
  useEffect(() => {
    if (!siteWide) return;
    const root = document.documentElement;
    const applied = JSON.parse(serialized) as [string, string][];
    for (const [token, value] of applied) root.style.setProperty(token, value);
    return () => {
      for (const [token] of applied) root.style.removeProperty(token);
    };
  }, [siteWide, serialized]);

  return (
    <Guide slug="customization">
      <Text>{t.intro}</Text>

      <H2 id="try-it">{t.tryIt}</H2>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ToggleGroup
          aria-label={t.preset}
          /* Five presets do not fit a phone on one line: they wrap. */
          className="max-w-full flex-wrap"
          value={preset ? [preset.id] : []}
          onValueChange={(next: unknown[]) => {
            const chosen = PRESETS.find(
              (candidate) => candidate.id === next[0],
            );
            if (!chosen) return;
            setChanged(chosen.values);
            setExtra(chosen.extra ?? {});
          }}
        >
          {PRESETS.map((candidate) => (
            <Toggle
              key={candidate.id}
              value={candidate.id}
              size="sm"
              className="w-auto px-3"
            >
              {t.presets[candidate.id]}
            </Toggle>
          ))}
        </ToggleGroup>
        <label className="flex items-center gap-3 text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg">
          <Switch checked={siteWide} onCheckedChange={setSiteWide} />
          {t.siteWide}
        </label>
      </div>

      <div className="grid gap-6 lg:grid-cols-[18rem_minmax(0,1fr)]">
        {/* One section per family, the first open: thirty-odd sliders in a column are
            a wall, and most visits change two or three of them. */}
        <Accordion defaultValue={[GROUPS[0]?.id]} className="self-start">
          {GROUPS.map((group) => (
            <AccordionItem key={group.id} value={group.id}>
              <AccordionTrigger>{t.groups[group.id]}</AccordionTrigger>
              <AccordionPanel>
                <div className="flex flex-col gap-3">
                  {group.controls.map((control) => (
                    <Slider
                      key={control.token}
                      // `Intl.NumberFormat` has no pixel unit, so the unit is in the name.
                      label={
                        control.unit
                          ? `${t.labels[control.token]} (${control.unit})`
                          : t.labels[control.token]
                      }
                      showValue
                      min={control.min}
                      max={control.max}
                      step={control.step ?? 1}
                      value={changed[control.token] ?? defaults[control.token]}
                      onValueChange={(value) => {
                        if (typeof value !== "number") return;
                        setChanged((current) => ({
                          ...current,
                          [control.token]: tidy(value),
                        }));
                      }}
                    />
                  ))}
                </div>
              </AccordionPanel>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="flex min-w-0 flex-col gap-4">
          <div
            data-slot="customization-preview"
            style={Object.fromEntries(declarations)}
            className="rounded-(--ui-radius-lg) border border-border bg-canvas p-4 sm:p-6"
          >
            <Preview />
          </div>
          <CodeBlock code={css} />
        </div>
      </div>

      <H2 id="the-classic-look">{t.classic}</H2>
      <Text>{t.classicBody}</Text>
      <div data-slot="classic-look">
        <CodeBlock code={classic} />
      </div>

      <H2 id="blur-and-translucency">{t.effects}</H2>
      <Text>{t.effectsBody}</Text>
      <CodeBlock {...effectsGlass} />
      <Text>{t.effectsNote}</Text>

      <H2 id="where-it-goes">{t.where}</H2>
      <Text>{t.whereBody}</Text>
    </Guide>
  );
}
