---
"@galarap/ui": minor
---

Adds `Code`: a word of code inside a sentence.

```tsx
<p>
  Run <Code>npm install @galarap/ui</Code> and import <Code>tokens.css</Code>.
</p>
```

A `<code>` tinted with `--ui-muted`, sized to the text around it, and left to right whatever the page is — inside a right-to-left sentence its quotes and slashes stay where they were typed. For one word or one line; a block of code with highlighting is the application's own.

It is set in `--ui-font-mono`, a new property whose default is the `--font-mono` of your own Tailwind (and the platform's monospace where there is none). The kit still ships no font and imposes no family: this is the one place it asks for a monospace, and it asks you which.
