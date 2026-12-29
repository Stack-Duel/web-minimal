import type { ReactNode } from "react";
import { MenuAuth } from "@/features/auth/menus/menu-auth";
import { UserMenu } from "@/features/auth/menus/user-menu";
import { Footer } from "@/shared/layout/footer";
import { Navbar } from "@/shared/layout/navbar";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col">
      <Navbar actions={<UserMenu />} menuFooter={<MenuAuth />} />
      {children}
      <Footer />
    </div>
  );
}
