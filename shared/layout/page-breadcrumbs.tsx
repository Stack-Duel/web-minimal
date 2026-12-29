import type { Route } from "next";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/shared/ui/breadcrumb";

export type PageBreadcrumbsProps = {
  parents?: { name: string; href: Route }[];
  current: ReactNode;
};

export function PageBreadcrumbs({
  parents = [],
  current,
}: PageBreadcrumbsProps) {
  return (
    <Breadcrumb className="min-w-0">
      <BreadcrumbList className="flex-nowrap">
        {parents.map(({ name, href }) => (
          <Fragment key={href}>
            <BreadcrumbItem className="min-w-0">
              <BreadcrumbLink asChild>
                <Link href={href} className="truncate">
                  {name}
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>/</BreadcrumbSeparator>
          </Fragment>
        ))}
        <BreadcrumbItem className="min-w-0">
          <BreadcrumbPage className="truncate">{current}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
