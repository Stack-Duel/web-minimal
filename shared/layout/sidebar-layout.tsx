import type { ReactNode } from "react";
import { SidebarInset, SidebarProvider } from "@/shared/ui/sidebar";
import { TooltipProvider } from "@/shared/ui/tooltip";
import { AppSidebar } from "./app-sidebar";

type SidebarLayoutProps = {
  children: ReactNode;
  footer: ReactNode;
};

export function SidebarLayout({ children, footer }: SidebarLayoutProps) {
  return (
    <TooltipProvider delayDuration={0}>
      <SidebarProvider>
        <AppSidebar footer={footer} />
        <SidebarInset>{children}</SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
