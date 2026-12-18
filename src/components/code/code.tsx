import type { HTMLAttributes, Ref } from "react";

import { cn } from "../../lib/cn.js";

/**
 * A word of code inside a sentence, as a `<code>`: a file name, a command, a value to
 * type. Tinted so it reads as a thing apart, and sized to the text around it.
 *
 * It is set in the host's monospace — `--ui-font-mono`, which is the `--font-mono` of the
 * host's Tailwind unless the host says otherwise — so the kit ships no font here either.
 * Code is written left to right whatever the page is: inside a right-to-left sentence
 * its punctuation stays where it was typed.
 *
 * For one line or one word. A block of code, with lines and highlighting, is the host's
 * own `<pre>` and its own highlighter.
 *
 * @example
 * <p>
 *   Run <Code>npm install @galarap/ui</Code> and import <Code>tokens.css</Code>.
 * </p>
 */
export function Code({
  className,
  ...props
}: HTMLAttributes<HTMLElement> & { ref?: Ref<HTMLElement> }) {
  return (
    <code
      data-slot="code"
      dir="ltr"
      className={cn(
        "rounded-(--ui-radius-sm) bg-muted px-1.5 py-0.5 font-(family-name:--ui-font-mono) text-[0.875em] text-muted-fg",
        className,
      )}
      {...props}
    />
  );
}
