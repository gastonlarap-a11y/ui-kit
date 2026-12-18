import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuGroupLabel,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@galarap/ui";

const AREA =
  "grid h-40 w-full max-w-80 place-items-center rounded-(--ui-radius-lg) border border-dashed border-border-strong text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg-muted select-none";

export function ContextMenuGroupedExample() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className={AREA}>
        Right-click the canvas
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuGroupLabel>View</ContextMenuGroupLabel>
          <ContextMenuCheckboxItem defaultChecked>
            Show grid
          </ContextMenuCheckboxItem>
          <ContextMenuCheckboxItem>Show rulers</ContextMenuCheckboxItem>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuItem>Paste</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
