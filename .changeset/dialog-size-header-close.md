---
"@galarap/ui": minor
---

`Dialog` grows three pieces:

- `DialogContent` takes a `size` — `sm`, `md`, `lg`, `xl` — read from the new `--ui-dialog-width-*` tokens (24, 28, 32 and 42rem). `md` is the default and is the 28rem the dialog always had, so nothing changes unless you pass it. `dialogContentVariants` is exported alongside.
- `DialogHeader` groups the title and description.
- `DialogCloseButton` is the corner X: a real `Dialog.Close` with an accessible name (`label`, default `"Close"`) that sits on the trailing edge and hands focus back to the trigger. The header leaves room for it only when it is there.
