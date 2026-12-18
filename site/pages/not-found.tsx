import {
  buttonVariants,
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateTitle,
} from "@galarap/ui";

import { useMessages } from "../lib/i18n.js";
import { Link } from "../lib/router.js";

export function NotFoundPage({ path }: { path: string }) {
  const t = useMessages().notFound;
  return (
    <EmptyState className="py-24">
      <EmptyStateTitle level={2}>{t.title}</EmptyStateTitle>
      <EmptyStateDescription>
        {t.body(<code dir="ltr">{path}</code>)}
      </EmptyStateDescription>
      <EmptyStateActions>
        <Link to="/" className={buttonVariants()}>
          {t.back}
        </Link>
      </EmptyStateActions>
    </EmptyState>
  );
}
