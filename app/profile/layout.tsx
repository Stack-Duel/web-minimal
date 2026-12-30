import type { ReactNode } from "react";
import { SidebarUser } from "@/features/auth/menus/sidebar-user";
import { SidebarLayout } from "@/shared/layout/sidebar-layout";

export default function ProfileLayout({ children }: { children: ReactNode }) {
  return <SidebarLayout footer={<SidebarUser />}>{children}</SidebarLayout>;
}
