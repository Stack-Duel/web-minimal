import type { Metadata } from "next";
import { SidebarUser } from "@/features/auth/menus/sidebar-user";
import { SettingsNav } from "@/features/auth/settings/settings-nav";
import { PageHeader } from "@/shared/layout/page-header";
import { SidebarLayout } from "@/shared/layout/sidebar-layout";
import { Card, CardContent } from "@/shared/ui/card";

export const metadata: Metadata = {
  title: "Settings",
  robots: { index: false },
};

export default function SettingsLayout({ children }: LayoutProps<"/settings">) {
  return (
    <SidebarLayout footer={<SidebarUser />}>
      <PageHeader current="Settings" />
      <main className="@container px-2 pb-2 md:px-4 md:pb-4">
        <div className="grid items-start gap-4 @3xl:grid-cols-4">
          <Card>
            <CardContent>
              <SettingsNav />
            </CardContent>
          </Card>
          <div className="min-w-0 @3xl:col-span-3">{children}</div>
        </div>
      </main>
    </SidebarLayout>
  );
}
