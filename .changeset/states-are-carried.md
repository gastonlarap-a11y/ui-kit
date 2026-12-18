---
"@galarap/ui": patch
---

A state the kit styles is now a state the element really carries.

- **Accordion:** the chevron turns when its panel opens. It styled `data-panel-open` on the icon, while Base UI sets that attribute on the trigger around it, so it never moved.
- **Combobox:** the chip the arrow keys land on is highlighted. It styled a `data-highlighted` Base UI never sets on a chip; it now styles the focus the chip actually receives.
- **Select:** the chevron turns while the list is open.
- **Invalid fields show it on the control itself.** `NumberField`, `Checkbox`, `Radio` and `Switch` draw their boundary in `--ui-danger` inside an invalid `Field`, as `Input` and `Select` already did. `Input` also reacts to `aria-invalid` on its own, outside a `Field`.
- **Textarea inside a `Field` is wired like an `Input`.** It is rendered through Base UI's field control, so the field names it, describes it and sets `aria-invalid`. A native `<textarea>` got none of the three, whatever the docs said. It carries `"use client"` now; its props and its `ref` are unchanged.

`Guides/States` guards all of it: it reads the sources against Base UI's own list of data attributes per part, and opens and invalidates real controls to read what the browser draws.
