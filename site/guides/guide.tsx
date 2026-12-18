import {
  PageHeader,
  PageHeaderContent,
  PageHeaderDescription,
  PageHeaderTitle,
} from "@galarap/ui";
import type { ReactNode } from "react";

import { GUIDES } from "../content.js";
import { useTranslate } from "../lib/i18n.js";

/** The heading of a guide, read from the same entry the sidebar lists it under. */
export function Guide({
  slug,
  children,
}: {
  slug: string;
  children: ReactNode;
}) {
  const tr = useTranslate();
  const guide = GUIDES.find((entry) => entry.slug === slug);
  if (!guide) throw new Error(`No guide is registered as "${slug}"`);
  return (
    <>
      <PageHeader>
        <PageHeaderContent>
          <PageHeaderTitle>{tr(guide.title)}</PageHeaderTitle>
          <PageHeaderDescription>{tr(guide.summary)}</PageHeaderDescription>
        </PageHeaderContent>
      </PageHeader>
      {children}
    </>
  );
}
