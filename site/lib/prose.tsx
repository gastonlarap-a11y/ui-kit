import { cn } from "@galarap/ui";
import type { HTMLAttributes, ReactNode } from "react";

import { Link } from "./router.js";

/**
 * The typography of a written page. The kit imposes no font and no prose styles, so the
 * site writes its own, from the same `--ui-*` scale the components read: restating the
 * scale in the Customization guide moves the text of the page with the controls.
 */

const INLINE = /(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g;

export function Code({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return (
    <code
      // An island of its own direction: `"@galarap/ui"` keeps its quotes where they are
      // inside a right-to-left sentence.
      dir="ltr"
      className={cn(
        "rounded-(--ui-radius-sm) bg-muted px-1.5 py-0.5 font-mono text-[0.875em] text-muted-fg",
        className,
      )}
      {...props}
    />
  );
}

const linkClasses =
  "font-medium text-fg underline decoration-border-strong underline-offset-4 hover:decoration-fg rounded-(--ui-radius-sm) outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid";

/** A link in running text: to a site path when it starts with `/`, outward otherwise. */
export function TextLink({
  to,
  children,
}: {
  to: string;
  children: ReactNode;
}) {
  if (to.startsWith("/")) {
    return (
      <Link to={to} className={linkClasses}>
        {children}
      </Link>
    );
  }
  return (
    <a href={to} className={linkClasses}>
      {children}
    </a>
  );
}

function inline(text: string): ReactNode[] {
  return text.split(INLINE).map((piece, index) => {
    if (piece.startsWith("`"))
      return <Code key={index}>{piece.slice(1, -1)}</Code>;
    if (piece.startsWith("**")) {
      return (
        <strong key={index} className="font-semibold text-fg">
          {/* What is emphasised may name a prop: `className`. */}
          {inline(piece.slice(2, -2))}
        </strong>
      );
    }
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(piece);
    if (link?.[1] && link[2]) {
      return (
        <TextLink key={index} to={link[2]}>
          {link[1]}
        </TextLink>
      );
    }
    return piece;
  });
}

/**
 * Renders the Markdown a JSDoc comment is written in: paragraphs, `-` lists, inline
 * code, bold and links. The comments in the sources are the text of the reference, and
 * this is all the syntax they use.
 */
export function Markdown({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  /* A list may follow the sentence that leads into it on the very next line, and a
     line under an item carries that item on, indented or not: Base UI's comments are
     written both ways. So a block is cut where its first item starts, and a block that
     starts with an item is a list to its end. */
  const blocks = text
    .trim()
    .split(/\n\s*\n/)
    .flatMap((block) => {
      const at = block.startsWith("- ") ? -1 : block.indexOf("\n- ");
      return at < 0 ? [block] : [block.slice(0, at), block.slice(at + 1)];
    });
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {blocks.map((block, index) => {
        if (block.startsWith("- ")) {
          const items = block
            .split(/\n(?=- )/)
            .map((item) => item.replace(/^- /, ""));
          return (
            <ul key={index} className="flex list-disc flex-col gap-1.5 ps-5">
              {items.map((item, at) => (
                <li key={at}>{inline(item.replace(/\s*\n\s*/g, " "))}</li>
              ))}
            </ul>
          );
        }
        return <p key={index}>{inline(block.replace(/\s*\n\s*/g, " "))}</p>;
      })}
    </div>
  );
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function Anchor({ id, children }: { id: string; children: ReactNode }) {
  return (
    <Link
      to={`#${id}`}
      className="rounded-(--ui-radius-sm) outline-none hover:underline hover:decoration-border-strong hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid"
    >
      {children}
    </Link>
  );
}

/** A section heading that can be linked to. `id` defaults to the heading's own words. */
export function H2({ id, children }: { id?: string; children: string }) {
  const anchor = id ?? slugify(children);
  return (
    <h2
      id={anchor}
      className="mt-6 scroll-mt-20 border-t border-border pt-8 text-(length:--ui-text-lg)/(--ui-text-lg--line-height) font-semibold tracking-(--ui-text-lg--letter-spacing) text-fg"
    >
      <Anchor id={anchor}>{children}</Anchor>
    </h2>
  );
}

export function H3({ id, children }: { id?: string; children: string }) {
  const anchor = id ?? slugify(children);
  return (
    <h3
      id={anchor}
      className="mt-2 scroll-mt-20 text-(length:--ui-text-base)/(--ui-text-base--line-height) font-semibold text-fg"
    >
      <Anchor id={anchor}>{children}</Anchor>
    </h3>
  );
}

/** Running text: a paragraph, or a list, at the page's reading size. */
export function Prose({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "flex max-w-[70ch] flex-col gap-3 text-(length:--ui-text-sm)/(--ui-text-base--line-height) text-fg-muted",
        className,
      )}
      {...props}
    />
  );
}

/**
 * Running text written as Markdown: what a guide says, which is a string so it can be
 * written once per language.
 */
export function Text({ children }: { children: string }) {
  return (
    <Prose>
      <Markdown text={children} />
    </Prose>
  );
}
