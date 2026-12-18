import { type ComponentProps } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  PageHeader,
  PageHeaderActions,
  PageHeaderContent,
  PageHeaderDescription,
  PageHeaderTitle,
} from "@galarap/ui";
import { PlusGlyph } from "../../glyphs.js";

/** The header every story here renders; `breadcrumbLabel` keeps two copies distinct. */
function Example({
  breadcrumbLabel,
  ...props
}: ComponentProps<typeof PageHeader> & { breadcrumbLabel?: string }) {
  return (
    <PageHeader {...props}>
      <PageHeaderContent>
        <Breadcrumb label={breadcrumbLabel}>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#billing">Billing</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Invoices</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <PageHeaderTitle>Invoices</PageHeaderTitle>
        <PageHeaderDescription>
          Everything you billed this year, with its payment status.
        </PageHeaderDescription>
      </PageHeaderContent>
      <PageHeaderActions>
        <Button variant="outline">Export</Button>
        <Button>
          <PlusGlyph className="size-4" />
          New invoice
        </Button>
      </PageHeaderActions>
    </PageHeader>
  );
}

export function PageHeaderExample() {
  return <Example />;
}
