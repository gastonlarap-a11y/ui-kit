import {
  Button,
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from "@galarap/ui";
import { FolderGlyph, PlusGlyph } from "../../glyphs.js";

export function EmptyStateExample() {
  return (
    <EmptyState>
      <EmptyStateIcon>
        <FolderGlyph />
      </EmptyStateIcon>
      <EmptyStateTitle>No projects yet</EmptyStateTitle>
      <EmptyStateDescription>
        Projects group your deployments, environment variables and domains.
        Create one to get started.
      </EmptyStateDescription>
      <EmptyStateActions>
        <Button variant="outline">Import from Git</Button>
        <Button>
          <PlusGlyph className="size-4" />
          New project
        </Button>
      </EmptyStateActions>
    </EmptyState>
  );
}
