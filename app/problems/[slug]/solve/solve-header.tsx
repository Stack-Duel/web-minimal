import { ClipboardList, Ellipsis, Menu, RotateCcw } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { PageBreadcrumbs } from "@/shared/layout/page-breadcrumbs";
import { links } from "@/shared/links";
import { ModeToggle } from "@/shared/theme/mode-toggle";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { Separator } from "@/shared/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/shared/ui/sheet";
import { SidebarTrigger } from "@/shared/ui/sidebar";

type SolveHeaderProps = {
  slug: string;
  title: string;
  languageSelect: ReactNode;
  onResetLayout: () => void;
};

function WorkspaceMenu({ onResetLayout }: Pick<SolveHeaderProps, "onResetLayout">) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Workspace options">
          <Ellipsis />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuItem onSelect={onResetLayout}>
          <RotateCcw />
          Reset layout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function MobileMenu({
  slug,
  title,
  languageSelect,
}: Omit<SolveHeaderProps, "onResetLayout">) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Problem options"
          className="ml-auto md:hidden"
        >
          <Menu />
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription className="sr-only">
            Language, theme and submissions
          </SheetDescription>
        </SheetHeader>
        <div className="flex flex-col gap-4 px-4">
          <div className="flex items-center justify-between gap-2">
            {languageSelect}
            <ModeToggle />
          </div>
          <Separator />
          <Button asChild variant="ghost" className="justify-start">
            <Link href={links.problem(slug)}>
              <ClipboardList />
              View Submissions
            </Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export function SolveHeader({
  slug,
  title,
  languageSelect,
  onResetLayout,
}: SolveHeaderProps) {
  return (
    <header className="flex h-14 shrink-0 items-center gap-2 px-2 md:px-4">
      <SidebarTrigger className="-ml-1" />
      <Separator
        orientation="vertical"
        className="mr-2 data-[orientation=vertical]:h-4 data-[orientation=vertical]:self-center"
      />
      <PageBreadcrumbs
        parents={[
          { name: "Problems", href: "/problems" },
          { name: slug, href: links.problem(slug) },
        ]}
        current="Solve"
      />
      <div className="ml-auto hidden shrink-0 items-center gap-2 md:flex">
        <Button asChild variant="ghost" className="hidden lg:inline-flex">
          <Link href={links.problem(slug)}>View Submissions</Link>
        </Button>
        {languageSelect}
        <ModeToggle />
        <WorkspaceMenu onResetLayout={onResetLayout} />
      </div>
      <MobileMenu slug={slug} title={title} languageSelect={languageSelect} />
    </header>
  );
}
