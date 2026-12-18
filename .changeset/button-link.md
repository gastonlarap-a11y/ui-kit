---
"@galarap/ui": minor
---

`Button` gains `variant="link"`: an action that reads as a link.

For the "Forgot your password?", the "Send the code again" and the "Undo" that every form ends up drawing with a `ghost` button and three overriding classes. It is still a `<button>` — what goes to another page is an `<a>`, styled with `buttonVariants()` if it should look like one.

```tsx
<Button variant="link" onClick={resend}>Send the code again</Button>

<p>
  No account yet?{" "}
  <Button variant="link" className="h-auto px-0">Create one</Button>
</p>
```

It is underlined at rest, the way the kit's other inline link is, because colour alone does not tell it from the words around it (SC 1.4.1). In a row it keeps the height of its `size`, so it lines up with the controls beside it and stays a 24px target; inside a sentence, `h-auto px-0` sets it flush with the words.

The accent as ink is now a measured pair: `Guides/Tokens` paints it on `--ui-surface` and on `--ui-canvas` in the six combinations, and the tightest is 4.89:1 (green, light, on canvas).
