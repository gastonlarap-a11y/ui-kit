---
"@galarap/ui": minor
---

Three more Base UI primitives, wrapped:

- `Menubar` and `MenubarTrigger` — a row of menus, as in a desktop application. Each menu is an ordinary `DropdownMenu` whose trigger is a `MenubarTrigger`; the arrow keys move between them.
- `NavigationMenu` with `NavigationMenuList`, `Item`, `Trigger`, `Content` and `Link` — a site's top navigation with panels of links. The portal, positioner, popup and viewport are bundled, and `NavigationMenuLink`'s `active` sets `aria-current="page"`.
- `PreviewCard` with `PreviewCardTrigger` and `PreviewCardContent` — a preview of where a link leads, on hover. It is a visual extra for pointer users only, so the link must stand on its own.
