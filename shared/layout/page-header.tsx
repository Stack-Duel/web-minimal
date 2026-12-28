import type { Route } from "next";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { ModeToggle } from "@/shared/theme/mode-toggle";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/shared/ui/breadcrumb";
import { Separator } from "@/shared/ui/separator";
import { SidebarTrigger } from "@/shared/ui/sidebar";
import { DiscordButton } from "./discord-button";

type PageHeaderProps = {
  parents?: { name: string; href: Route }[];
  current: ReactNode;
};

export function PageHeader({ parents = [], current }: PageHeaderProps) {
  return (
    <header className="flex min-h-16 shrink-0 items-center gap-2 px-2 py-2 md:px-4">
      <SidebarTrigger className="-ml-1" />
      <Separator
        orientation="vertical"
        className="mr-2 data-[orientation=vertical]:h-4 data-[orientation=vertical]:self-center"
      />
      <Breadcrumb>
        <BreadcrumbList>
          {parents.map(({ name, href }) => (
            <Fragment key={href}>
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink asChild>
                  <Link href={href}>{name}</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
            </Fragment>
          ))}
          <BreadcrumbItem>
            <BreadcrumbPage>{current}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="mr-3 ml-auto flex items-center gap-2">
        <DiscordButton />
        <ModeToggle />
      </div>
    </header>
  );
}
