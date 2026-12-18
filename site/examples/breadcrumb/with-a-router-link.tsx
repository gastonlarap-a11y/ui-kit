import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@galarap/ui";

export function BreadcrumbWithARouterLinkExample() {
  return (
    <Breadcrumb label="Router trail">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink render={<a href="#projects" data-router="" />}>
            Projects
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Settings</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
