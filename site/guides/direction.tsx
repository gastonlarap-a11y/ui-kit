import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  Field,
  FieldLabel,
  Input,
  Switch,
} from "@galarap/ui";

import { CodeBlock } from "../lib/code.js";
import { ArrowIcon } from "../lib/icons.js";
import { useCopy } from "../lib/i18n.js";
import { H2, Text } from "../lib/prose.js";
import * as documentDirection from "../snippets/direction-document.html?highlight";
import { Guide } from "./guide.js";

const SAMPLES = [
  {
    dir: "ltr",
    lang: "en",
    title: "Left to right",
    name: "Name",
    next: "Continue",
    updates: "Updates",
  },
  {
    dir: "rtl",
    lang: "ar",
    title: "Right to left",
    name: "الاسم",
    next: "متابعة",
    updates: "التحديثات",
  },
] as const;

const en = {
  intro:
    "The components use logical CSS, so they follow the document's direction with no props of their own:",
  below:
    "The preferences button in the header switches this whole site. Below, the same markup twice, each in a subtree with its own `dir`:",
  choice: "The one choice to make",
  choiceBody:
    '`Drawer` is the one place with a decision. `side="start"` and `side="end"` follow the reading direction; `side="left"` and `side="right"` mean the physical edge of the screen whatever the direction is. Pick whichever the panel actually means.',
  popups:
    "A popup inherits the direction of the document, not of the subtree its trigger sits in, for the same reason it inherits the document's theme: it renders into `<body>`.",
};

const es: typeof en = {
  intro:
    "Los componentes usan CSS lógico, así que siguen la dirección del documento sin props propias:",
  below:
    "El botón de preferencias de la cabecera cambia todo este sitio. Abajo, el mismo marcado dos veces, cada uno en un subárbol con su propio `dir`:",
  choice: "La única decisión que hay que tomar",
  choiceBody:
    '`Drawer` es el único lugar donde hay que decidir. `side="start"` y `side="end"` siguen la dirección de lectura; `side="left"` y `side="right"` significan el borde físico de la pantalla, sea cual sea la dirección. Elige lo que el panel realmente quiere decir.',
  popups:
    "Un popup hereda la dirección del documento, no la del subárbol donde está su disparador, por la misma razón por la que hereda el tema del documento: se dibuja dentro de `<body>`.",
};

const COPY = { en, es };

export function DirectionGuide() {
  const t = useCopy(COPY);
  return (
    <Guide slug="direction">
      <Text>{t.intro}</Text>
      <CodeBlock {...documentDirection} />
      <Text>{t.below}</Text>

      <div className="grid gap-4 md:grid-cols-2">
        {SAMPLES.map((sample) => (
          <div
            key={sample.dir}
            dir={sample.dir}
            lang={sample.lang}
            className="flex flex-col gap-4 rounded-(--ui-radius-lg) border border-border bg-canvas p-4"
          >
            <Breadcrumb label={sample.title}>
              <BreadcrumbList>
                <BreadcrumbItem>{sample.updates}</BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{sample.name}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <Field name={`name-${sample.dir}`}>
              <FieldLabel>{sample.name}</FieldLabel>
              <Input />
            </Field>
            <label className="flex items-center gap-3 text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg">
              <Switch name={`updates-${sample.dir}`} defaultChecked />
              {sample.updates}
            </label>
            <Button className="self-start">
              {sample.next}
              {/* A glyph that means "forward" has no logical form: it is flipped. */}
              <ArrowIcon className="rtl:-scale-x-100" />
            </Button>
          </div>
        ))}
      </div>

      <H2 id="the-one-choice-to-make">{t.choice}</H2>
      <Text>{t.choiceBody}</Text>
      <Text>{t.popups}</Text>
    </Guide>
  );
}
