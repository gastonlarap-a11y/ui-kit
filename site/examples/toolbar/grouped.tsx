import {
  Button,
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarLink,
  ToolbarSeparator,
} from "@galarap/ui";

export function ToolbarGroupedExample() {
  return (
    <Toolbar aria-label="Document actions">
      <ToolbarGroup>
        <ToolbarButton>Save</ToolbarButton>
        <ToolbarButton>Duplicate</ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarButton
        render={
          <Button size="sm" variant="danger">
            Delete
          </Button>
        }
      />
      <ToolbarSeparator />
      <ToolbarLink href="#docs">Docs</ToolbarLink>
    </Toolbar>
  );
}
