import { ModeToggle } from "@/shared/theme/mode-toggle";
import { Separator } from "@/shared/ui/separator";
import { SidebarTrigger } from "@/shared/ui/sidebar";
import { DiscordButton } from "./discord-button";
import { PageBreadcrumbs, type PageBreadcrumbsProps } from "./page-breadcrumbs";

export function PageHeader(props: PageBreadcrumbsProps) {
  return (
    <header className="flex min-h-16 shrink-0 items-center gap-2 px-2 py-2 md:px-4">
      <SidebarTrigger className="-ml-1" />
      <Separator
        orientation="vertical"
        className="mr-2 data-[orientation=vertical]:h-4 data-[orientation=vertical]:self-center"
      />
      <PageBreadcrumbs {...props} />
      <div className="mr-3 ml-auto flex items-center gap-2">
        <DiscordButton />
        <ModeToggle />
      </div>
    </header>
  );
}
