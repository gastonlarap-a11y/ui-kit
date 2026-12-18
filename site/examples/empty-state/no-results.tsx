import {
  Button,
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from "@galarap/ui";
import { SearchGlyph } from "../../glyphs.js";

export function EmptyStateNoResultsExample() {
  return (
    <EmptyState className="rounded-(--ui-radius-lg) border border-dashed border-border-strong">
      <EmptyStateIcon>
        <SearchGlyph />
      </EmptyStateIcon>
      <EmptyStateTitle level={3}>No results for “invoice 2024”</EmptyStateTitle>
      <EmptyStateDescription>
        Check the spelling, or search across every workspace.
      </EmptyStateDescription>
      <EmptyStateActions>
        <Button variant="ghost">Clear search</Button>
      </EmptyStateActions>
    </EmptyState>
  );
}
