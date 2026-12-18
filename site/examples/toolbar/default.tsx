import { Toolbar, ToolbarButton, ToolbarSeparator } from "@galarap/ui";

export function ToolbarExample() {
  return (
    <Toolbar aria-label="Document actions">
      <ToolbarButton>Save</ToolbarButton>
      <ToolbarButton>Duplicate</ToolbarButton>
      <ToolbarSeparator />
      <ToolbarButton>Delete</ToolbarButton>
    </Toolbar>
  );
}
