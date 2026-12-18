import { Toolbar, ToolbarButton, ToolbarSeparator } from "@galarap/ui";

export function ToolbarVerticalExample() {
  return (
    <Toolbar aria-label="Document actions" orientation="vertical">
      <ToolbarButton>Save</ToolbarButton>
      <ToolbarButton>Duplicate</ToolbarButton>
      <ToolbarSeparator />
      <ToolbarButton>Delete</ToolbarButton>
    </Toolbar>
  );
}
