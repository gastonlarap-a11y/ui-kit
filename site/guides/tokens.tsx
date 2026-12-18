import { Badge, cn } from "@galarap/ui";
import { useEffect, useRef, useState } from "react";

import {
  BOUNDARY_PAIRS,
  CHART_PAIRS,
  contrastRatio,
  TEXT_PAIRS,
  type Pair,
} from "../lib/contrast.js";
import { useCopy } from "../lib/i18n.js";
import { H2, Text } from "../lib/prose.js";
import { useSettings } from "../lib/settings.js";
import { Guide } from "./guide.js";

/** One pair, painted, with the ratio this browser measures for it right now. */
function Swatch({ pair, theme }: { pair: Pair; theme: string }) {
  const swatch = useRef<HTMLDivElement>(null);
  const [ratio, setRatio] = useState<number | null>(null);
  // `COPY` is declared below the components that read it, and read when they render.
  const { needs } = useCopy(COPY);

  useEffect(() => {
    // A frame later, so the document has taken the brand and scheme just chosen.
    const frame = requestAnimationFrame(() => {
      const sample = swatch.current?.querySelector('[data-slot="sample"]');
      if (!swatch.current || !sample) return;
      setRatio(
        contrastRatio(
          getComputedStyle(sample)[pair.read],
          getComputedStyle(swatch.current).backgroundColor,
        ),
      );
    });
    return () => cancelAnimationFrame(frame);
  }, [pair.read, theme]);

  const passes = ratio !== null && ratio >= pair.min;
  return (
    // `min-w-0`: a grid item is at least as wide as its longest name otherwise, and at
    // 320 px that pushed the page sideways once the measured ratio had been drawn.
    <li className="flex min-w-0 items-center gap-3 rounded-(--ui-radius-lg) border border-border bg-surface p-3">
      <div
        ref={swatch}
        className={cn(
          "flex size-12 shrink-0 items-center justify-center rounded-(--ui-radius-md) border border-border",
          pair.against,
        )}
      >
        {pair.read === "color" ? (
          <span
            data-slot="sample"
            aria-hidden
            className={cn("font-semibold", pair.sample)}
          >
            Aa
          </span>
        ) : (
          <span
            data-slot="sample"
            aria-hidden
            className={cn("size-5 rounded-full", pair.sample)}
          />
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-(length:--ui-text-sm)/(--ui-text-sm--line-height) font-medium text-fg">
          {pair.name}
        </span>
        <span className="text-(length:--ui-text-xs)/(--ui-text-xs--line-height) text-fg-muted">
          {needs(pair.min)}
        </span>
      </div>
      {ratio === null ? null : (
        <Badge variant={passes ? "success" : "danger"} className="font-mono">
          {ratio.toFixed(2)}:1
        </Badge>
      )}
    </li>
  );
}

function Pairs({ pairs, theme }: { pairs: readonly Pair[]; theme: string }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {pairs.map((pair) => (
        <Swatch key={pair.name} pair={pair} theme={theme} />
      ))}
    </ul>
  );
}

const en = {
  needs: (ratio: number) => `needs ${ratio}:1`,
  intro: `Colour is a small set of semantic tokens (\`bg-surface\`, \`text-fg-muted\`, \`border-border-strong\`, …), each a \`--ui-*\` property that the brand and the scheme redefine. The components never use a raw palette colour.

The ratios below are not copied from a table: this page paints each pair and measures it, in the brand and scheme you have chosen in the header. Change them and the numbers change. The same pairs are asserted in all six combinations on every pull request, so a token edit that drops one below its floor cannot merge.`,
  text: "Text",
  textBody: "Body text needs 4.5:1 against what it sits on (WCAG 1.4.3).",
  boundaries: "Control boundaries",
  boundariesBody:
    "The edge that identifies a control needs 3:1 (WCAG 1.4.11). That edge is `--ui-border-strong`. `--ui-border` stays a soft hairline for what only groups or separates, a card outline or a table rule, which 1.4.11 does not reach.",
  charts: "Chart series",
  chartsBody:
    "A bar or a line has to be made out against what it sits on, so each of the five series colours needs 3:1 too. They are the same five hues for every brand, and a brand starts the cycle at its own: a chart with one series wears the brand. Any two of the five also stay apart for a reader with protanopia or deuteranopia, which this page does not measure: the palette was chosen by that calculation.",
  yours: "When the palette is yours",
  yoursBody:
    "Once you point the colours at your own values, these guarantees describe the kit's palette, not your application's. See [Adopting in an existing app](/guides/adoption).",
};

const es: typeof en = {
  needs: (ratio: number) => `necesita ${ratio}:1`,
  intro: `El color es un conjunto pequeño de tokens semánticos (\`bg-surface\`, \`text-fg-muted\`, \`border-border-strong\`, …), cada uno una propiedad \`--ui-*\` que la marca y el esquema redefinen. Los componentes nunca usan un color crudo de una paleta.

Las razones de abajo no están copiadas de una tabla: esta página pinta cada par y lo mide, en la marca y el esquema que elegiste en la cabecera. Cámbialos y los números cambian. Los mismos pares se verifican en las seis combinaciones en cada pull request, así que un cambio de token que deje a uno bajo su mínimo no se puede fusionar.`,
  text: "Texto",
  textBody:
    "El texto de lectura necesita 4.5:1 contra aquello sobre lo que está (WCAG 1.4.3).",
  boundaries: "Bordes de los controles",
  boundariesBody:
    "El borde que identifica a un control necesita 3:1 (WCAG 1.4.11). Ese borde es `--ui-border-strong`. `--ui-border` queda como una línea suave para lo que solo agrupa o separa, el contorno de una tarjeta o la regla de una tabla, que 1.4.11 no alcanza.",
  charts: "Series de los gráficos",
  chartsBody:
    "Una barra o una línea tiene que distinguirse de aquello sobre lo que está, así que cada uno de los cinco colores de serie también necesita 3:1. Son los mismos cinco tonos para todas las marcas, y cada marca empieza el ciclo en el suyo: un gráfico con una sola serie lleva la marca. Dos cualesquiera de los cinco también se distinguen para quien tiene protanopia o deuteranopia, cosa que esta página no mide: la paleta se eligió con ese cálculo.",
  yours: "Cuando la paleta es tuya",
  yoursBody:
    "Una vez que apuntas los colores a tus propios valores, estas garantías describen la paleta del kit, no la de tu aplicación. Mira [Adopción en una app existente](/guides/adoption).",
};

const COPY = { en, es };

export function TokensGuide() {
  const settings = useSettings();
  const t = useCopy(COPY);
  const theme = `${settings.brand}-${settings.scheme}`;

  return (
    <Guide slug="tokens">
      <Text>{t.intro}</Text>

      <H2 id="text">{t.text}</H2>
      <Text>{t.textBody}</Text>
      <Pairs pairs={TEXT_PAIRS} theme={theme} />

      <H2 id="control-boundaries">{t.boundaries}</H2>
      <Text>{t.boundariesBody}</Text>
      <Pairs pairs={BOUNDARY_PAIRS} theme={theme} />

      <H2 id="chart-series">{t.charts}</H2>
      <Text>{t.chartsBody}</Text>
      <Pairs pairs={CHART_PAIRS} theme={theme} />

      <H2 id="when-the-palette-is-yours">{t.yours}</H2>
      <Text>{t.yoursBody}</Text>
    </Guide>
  );
}
