import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@galarap/ui";

const AREA =
  "grid h-40 w-full max-w-80 place-items-center rounded-(--ui-radius-lg) border border-dashed border-border-strong text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg-muted select-none";

export function ContextMenuExample() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className={AREA}>Right-click here</ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>Open</ContextMenuItem>
        <ContextMenuItem>Rename</ContextMenuItem>
        <ContextMenuItem>Duplicate</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem className="text-danger">Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
