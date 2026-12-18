import {
  Button,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Toggle,
} from "@galarap/ui";

import { CodeBlock } from "../lib/code.js";
import { useCopy } from "../lib/i18n.js";
import { Code, H2, Text } from "../lib/prose.js";
import * as row from "../snippets/sizing-row.tsx?highlight";
import { Guide } from "./guide.js";

const SIZES = [
  { size: "sm", height: "32px", token: "--ui-control-height-sm" },
  { size: "md", height: "36px", token: "--ui-control-height-md" },
  { size: "lg", height: "44px", token: "--ui-control-height-lg" },
] as const;

const en = {
  intro:
    "Controls that can sit in a row share one scale, so they line up without a height override.",
  tableLabel: "Size steps",
  height: "Height",
  property: "Property",
  default: "default",
  row: "One row per step",
  search: "Search",
  status: "Status",
  all: "All",
  open: "Open",
  bold: "Bold",
  go: "Go",
  which: "Which controls take it",
  whichBody:
    "`Button`, `Input`, `Textarea`, `SelectTrigger` and `Toggle` take `size`. `Checkbox`, `Radio`, `Switch` and `NumberField` do not: their geometry is tied to details that do not scale by swapping a height, and a wrong `size` there would look aligned while being off by a pixel.",
  restate:
    "The three heights are properties like any other: restate them and every control moves together. [Customization](/guides/customization) has a slider for each.",
};

const es: typeof en = {
  intro:
    "Los controles que pueden ir en una misma fila comparten una escala, así que se alinean sin tener que forzar una altura.",
  tableLabel: "Pasos de tamaño",
  height: "Altura",
  property: "Propiedad",
  default: "por defecto",
  row: "Una fila por cada paso",
  search: "Buscar",
  status: "Estado",
  all: "Todos",
  open: "Abiertos",
  bold: "Negrita",
  go: "Ir",
  which: "Qué controles lo aceptan",
  whichBody:
    "`Button`, `Input`, `Textarea`, `SelectTrigger` y `Toggle` aceptan `size`. `Checkbox`, `Radio`, `Switch` y `NumberField` no: su geometría depende de detalles que no escalan con solo cambiar una altura, y un `size` equivocado ahí se vería alineado estando corrido un píxel.",
  restate:
    "Las tres alturas son propiedades como cualquier otra: redefínelas y todos los controles se mueven juntos. [Personalización](/guides/customization) tiene un deslizador para cada una.",
};

const COPY = { en, es };

export function SizingGuide() {
  const t = useCopy(COPY);
  return (
    <Guide slug="sizing">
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
            <TableHead>
              <Code>size</Code>
            </TableHead>
            <TableHead>{t.height}</TableHead>
            <TableHead>{t.property}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {SIZES.map(({ size, height, token }) => (
            <TableRow key={size}>
              <TableCell>
                <Code>{size}</Code>
              </TableCell>
              <TableCell>
                {size === "md" ? `${height} (${t.default})` : height}
              </TableCell>
              <TableCell>
                <Code>{token}</Code>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <CodeBlock {...row} />

      <H2 id="one-row-per-step">{t.row}</H2>
      <div className="flex flex-col gap-4 rounded-(--ui-radius-lg) border border-border bg-canvas p-4 sm:p-6">
        {SIZES.map(({ size }) => (
          <div key={size} className="flex flex-wrap items-center gap-2">
            <Input
              size={size}
              aria-label={`${t.search}, ${size}`}
              placeholder={t.search}
              className="w-40"
            />
            <Select
              defaultValue="all"
              items={[
                { value: "all", label: t.all },
                { value: "open", label: t.open },
              ]}
            >
              <SelectTrigger
                size={size}
                aria-label={`${t.status}, ${size}`}
                className="w-32"
              />
              <SelectContent>
                <SelectItem value="all">{t.all}</SelectItem>
                <SelectItem value="open">{t.open}</SelectItem>
              </SelectContent>
            </Select>
            <Toggle size={size} aria-label={`${t.bold}, ${size}`}>
              B
            </Toggle>
            <Button size={size}>{t.go}</Button>
          </div>
        ))}
      </div>

      <H2 id="which-controls-take-it">{t.which}</H2>
      <Text>{t.whichBody}</Text>
      <Text>{t.restate}</Text>
    </Guide>
  );
}
