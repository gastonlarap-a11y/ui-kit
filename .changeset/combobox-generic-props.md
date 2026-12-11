---
"@galarap/ui": patch
---

`Combobox` is now generic over its item value, like Base UI's own root. `ComboboxProps` used to be `ComponentProps<typeof Root>`, which collapsed the generics to `unknown`, so `value` and `onValueChange` were typed `unknown` for consumers.
