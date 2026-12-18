import {
  Badge,
  Kbd,
  KbdGroup,
  PageHeader,
  PageHeaderContent,
  PageHeaderDescription,
  PageHeaderTitle,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@galarap/ui";
import { Fragment } from "react";

import type { ApiComponent, ApiPart } from "../build/api.js";
import { EXAMPLES } from "../examples/manifest.js";
import { PropsTable } from "../lib/api-table.js";
import { CodeBlock } from "../lib/code.js";
import { Example } from "../lib/example.js";
import {
  ApiReference,
  useApiTranslate,
  useCopy,
  useLocale,
  useMessages,
  useTranslate,
  type Localized,
} from "../lib/i18n.js";
import { KEYBOARD, type KeyRow } from "../keyboard.js";
import { Code, H2, H3, Markdown, Prose } from "../lib/prose.js";
import { Link } from "../lib/router.js";

/** What a consumer types first: every part of the component, from the package root. */
function importLine(component: ApiComponent): string {
  const names = component.parts.map((part) => part.name);
  const list =
    names.length > 3
      ? `\n  ${names.join(",\n  ")},\n`
      : ` ${names.join(", ")} `;
  return `import {${list}} from "@galarap/ui";`;
}

/* How a key is drawn: its glyph where it has one, its name where it does not. */
const KEY_GLYPH: Readonly<Record<string, string>> = {
  Meta: "⌘",
  Control: "Ctrl",
  ArrowDown: "↓",
  ArrowUp: "↑",
  ArrowLeft: "←",
  ArrowRight: "→",
  Escape: "Esc",
  Backspace: "⌫",
};
/* What a screen reader should say for a glyph, in each language. */
const KEY_NAME: Localized<Readonly<Record<string, string>>> = {
  en: {
    "⌘": "Command",
    "↓": "Down arrow",
    "↑": "Up arrow",
    "←": "Left arrow",
    "→": "Right arrow",
    "⌫": "Backspace",
    Esc: "Escape",
    Ctrl: "Control",
  },
  es: {
    "⌘": "Comando",
    "↓": "Flecha abajo",
    "↑": "Flecha arriba",
    "←": "Flecha izquierda",
    "→": "Flecha derecha",
    "⌫": "Retroceso",
    Esc: "Escape",
    Ctrl: "Control",
  },
};

function Key({ row }: { row: KeyRow }) {
  const names = useCopy(KEY_NAME);
  return (
    <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
      {row.keys.map((chord, index) => (
        <Fragment key={chord}>
          {index > 0 ? <span className="text-fg-muted">/</span> : null}
          {/* A shortcut reads in its own order whatever the page's direction. */}
          <KbdGroup dir="ltr">
            {chord.split("+").map((key) => {
              const glyph = KEY_GLYPH[key] ?? key;
              return (
                <Kbd key={key} aria-label={names[glyph]}>
                  {glyph}
                </Kbd>
              );
            })}
          </KbdGroup>
        </Fragment>
      ))}
    </span>
  );
}

/** The keys the component's own stories press, and what each was seen to do. */
function Keyboard({ rows }: { rows: readonly KeyRow[] }) {
  const t = useMessages().component;
  const locale = useLocale();
  return (
    <>
      <H2 id="keyboard">{t.keyboard}</H2>
      <Prose>
        <p>{t.keyboardIntro}</p>
      </Prose>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-44">{t.key}</TableHead>
            <TableHead>{t.action}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.keys.join()} className="align-top">
              <TableCell>
                <Key row={row} />
              </TableCell>
              <TableCell className="whitespace-normal">
                <Markdown text={row.does[locale]} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  );
}

function Part({ part }: { part: ApiPart }) {
  const t = useMessages().component;
  const describe = useApiTranslate();
  return (
    <section
      aria-labelledby={`api-${part.name}`}
      className="flex flex-col gap-3"
    >
      <H3 id={`api-${part.name}`}>{part.name}</H3>
      {part.description ? (
        <Prose>
          <Markdown text={describe(part.description)} />
        </Prose>
      ) : null}
      {part.slots.length > 0 || part.element ? (
        <Prose>
          <p>
            {part.slots.length > 0 ? (
              <>
                {t.renders}{" "}
                {part.slots.map((slot, index) => (
                  <span key={slot}>
                    {index > 0 ? ", " : null}
                    <Code>{`data-slot="${slot}"`}</Code>
                  </span>
                ))}
                .{" "}
              </>
            ) : null}
            {part.element ? t.alsoTakes(<Code>{part.element}</Code>) : null}
          </p>
        </Prose>
      ) : null}
      {part.props.length > 0 ? <PropsTable part={part} /> : null}
    </section>
  );
}

const TOC_LINK =
  "rounded-(--ui-radius-sm) py-1 text-fg-muted outline-none hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid";

/** The reference page of one component: what it is, how it is used, what it takes. */
export function ComponentPage({ component }: { component: ApiComponent }) {
  return (
    <ApiReference>
      <Reference component={component} />
    </ApiReference>
  );
}

function Reference({ component }: { component: ApiComponent }) {
  const examples = EXAMPLES[component.slug] ?? [];
  const root = component.parts.find((part) => part.description);
  const keyboard = KEYBOARD[component.slug];
  const t = useMessages();
  const tr = useTranslate();
  const describe = useApiTranslate();

  return (
    <div className="flex gap-10">
      <div className="flex min-w-0 flex-1 flex-col gap-6">
        <PageHeader>
          <PageHeaderContent>
            <Badge variant="outline" className="self-start">
              {t.sections[component.category]}
            </Badge>
            <PageHeaderTitle>{component.name}</PageHeaderTitle>
            <PageHeaderDescription>
              {tr(component.summary)}
            </PageHeaderDescription>
          </PageHeaderContent>
        </PageHeader>

        <CodeBlock code={importLine(component)} />

        {root ? (
          <Prose>
            <Markdown text={describe(root.description)} />
          </Prose>
        ) : null}

        <H2 id="examples">{t.component.examples}</H2>
        {examples.map((entry) => (
          <Example key={entry.file} slug={component.slug} entry={entry} />
        ))}

        {keyboard ? <Keyboard rows={keyboard} /> : null}

        <H2 id="api">{t.component.api}</H2>
        {component.parts.map((part) => (
          <Part key={part.name} part={part} />
        ))}

        {component.values.length > 0 ? (
          <>
            <H2 id="exports">{t.component.exports}</H2>
            {component.values.map((value) => (
              <section
                key={value.name}
                aria-labelledby={`api-${value.name}`}
                className="flex flex-col gap-3"
              >
                <H3 id={`api-${value.name}`}>{value.name}</H3>
                {value.description ? (
                  <Prose>
                    <Markdown text={describe(value.description)} />
                  </Prose>
                ) : null}
                <CodeBlock code={value.signature} />
              </section>
            ))}
          </>
        ) : null}
      </div>

      <nav
        aria-label={t.component.onThisPage}
        className="sticky top-20 hidden max-h-[calc(100dvh-6rem)] w-48 shrink-0 flex-col self-start overflow-y-auto text-(length:--ui-text-sm)/(--ui-text-sm--line-height) xl:flex"
      >
        <span className="pb-2 font-medium text-fg">
          {t.component.onThisPage}
        </span>
        <Link to="#examples" className={TOC_LINK}>
          {t.component.examples}
        </Link>
        {examples.map((entry) => (
          <Link
            key={entry.file}
            to={`#example-${entry.file}`}
            className={`${TOC_LINK} ps-3`}
          >
            {tr(entry.title)}
          </Link>
        ))}
        {keyboard ? (
          <Link to="#keyboard" className={TOC_LINK}>
            {t.component.keyboard}
          </Link>
        ) : null}
        <Link to="#api" className={TOC_LINK}>
          {t.component.api}
        </Link>
        {component.parts.map((part) => (
          <Link
            key={part.name}
            to={`#api-${part.name}`}
            className={`${TOC_LINK} ps-3`}
          >
            {part.name}
          </Link>
        ))}
      </nav>
    </div>
  );
}
