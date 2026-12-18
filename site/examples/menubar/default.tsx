import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  Menubar,
  MenubarTrigger,
} from "@galarap/ui";

export function MenubarExample() {
  return (
    <Menubar>
      <DropdownMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>New file</DropdownMenuItem>
          <DropdownMenuItem>Open…</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Export</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <DropdownMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Undo</DropdownMenuItem>
          <DropdownMenuItem>Redo</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <DropdownMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <DropdownMenuContent>
          <DropdownMenuCheckboxItem defaultChecked>
            Show sidebar
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem>Show minimap</DropdownMenuCheckboxItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </Menubar>
  );
}
