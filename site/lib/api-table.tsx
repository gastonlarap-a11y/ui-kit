import {
  Badge,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@galarap/ui";

import type { ApiPart } from "../build/api.js";
import { useApiTranslate, useMessages } from "./i18n.js";
import { Code, Markdown } from "./prose.js";

/** `import("@base-ui/react").Orientation` reads as `Orientation`. */
function readable(type: string): string {
  return type.replace(/import\("[^"]+"\)\./g, "");
}

/** The props of one part, as the compiler sees them. */
export function PropsTable({ part }: { part: ApiPart }) {
  const t = useMessages().component;
  const describe = useApiTranslate();
  return (
    <Table
      // A props table is wider than a phone: its scroll box is one named tab stop.
      containerProps={{
        tabIndex: 0,
        role: "region",
        "aria-label": t.propsOf(part.name),
      }}
    >
      <TableHeader>
        <TableRow>
          <TableHead className="w-44">{t.prop}</TableHead>
          <TableHead>{t.type}</TableHead>
          <TableHead className="w-28">{t.default}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {part.props.map((prop) => (
          <TableRow key={prop.name} className="align-top">
            <TableCell>
              <div className="flex flex-wrap items-center gap-2">
                <Code className="bg-transparent px-0 font-medium text-fg">
                  {prop.name}
                </Code>
                {prop.required ? (
                  <Badge variant="accent">{t.required}</Badge>
                ) : null}
              </div>
            </TableCell>
            <TableCell className="min-w-64 whitespace-normal">
              <Code className="break-words whitespace-pre-wrap">
                {readable(prop.type)}
              </Code>
              {prop.description ? (
                <Markdown
                  text={describe(prop.description)}
                  className="mt-2 text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg-muted"
                />
              ) : null}
            </TableCell>
            <TableCell>
              {prop.default ? (
                <Code>{prop.default}</Code>
              ) : (
                <span className="text-fg-muted">—</span>
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
