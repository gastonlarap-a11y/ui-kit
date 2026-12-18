import { Button, cn } from "@galarap/ui";
import { useEffect, useState } from "react";

import { useMessages } from "./i18n.js";
import { CheckIcon, CopyIcon } from "./icons.js";

type CopyState = "idle" | "copied" | "failed";

/** Copies `text` and says so, to the eye and to a screen reader, for two seconds. */
export function CopyButton({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const [state, setState] = useState<CopyState>("idle");
  const t = useMessages().code;
  const label = { idle: t.copy, copied: t.copied, failed: t.failed }[state];

  useEffect(() => {
    if (state === "idle") return;
    const timer = window.setTimeout(() => setState("idle"), 2000);
    return () => window.clearTimeout(timer);
  }, [state]);

  return (
    <>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={t.copy}
        className={className}
        onClick={() => {
          // The clipboard is refused outside a secure context or without permission;
          // the button says so instead of pretending.
          navigator.clipboard.writeText(text).then(
            () => setState("copied"),
            () => setState("failed"),
          );
        }}
      >
        {state === "copied" ? <CheckIcon /> : <CopyIcon />}
      </Button>
      <span role="status" className="sr-only">
        {state === "idle" ? "" : label}
      </span>
    </>
  );
}

export interface CodeBlockProps {
  /** The text that is copied, and shown when there is no highlighted version. */
  code: string;
  /** Shiki's markup for the same text, from a `?highlight` import. */
  html?: string;
  /** Limits the height and scrolls inside: a whole file under a small example. */
  clamp?: boolean;
  className?: string;
}

const preClasses = cn(
  "[&_pre]:overflow-auto [&_pre]:p-4 [&_pre]:pe-12 [&_pre]:font-mono [&_pre]:text-(length:--ui-text-xs)/(--ui-text-sm--line-height)",
  "[&_pre]:outline-none [&_pre]:focus-visible:outline-2 [&_pre]:focus-visible:-outline-offset-2 [&_pre]:focus-visible:outline-ring [&_pre]:focus-visible:outline-solid",
);

/**
 * A block of code with a copy button. The `<pre>` is the element that scrolls and it is
 * focusable, so a long line can be read from the keyboard.
 */
export function CodeBlock({
  code,
  html,
  clamp = false,
  className,
}: CodeBlockProps) {
  return (
    <div
      data-slot="code-block"
      // Code reads left to right whatever the page does; without this a right-to-left
      // page moves each line's punctuation to its other end.
      dir="ltr"
      className={cn(
        "relative overflow-hidden rounded-(--ui-radius-lg) border border-border bg-surface text-fg",
        preClasses,
        clamp && "[&_pre]:max-h-96",
        className,
      )}
    >
      {html ? (
        // Built from the repository's own files at build time, never from input.
        <div dangerouslySetInnerHTML={{ __html: html }} />
      ) : (
        <pre tabIndex={0}>
          <code>{code}</code>
        </pre>
      )}
      <CopyButton text={code} className="absolute end-2 top-2 bg-surface" />
    </div>
  );
}
