"use client";

import { MonitorCog, Settings2, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/shared/ui/button";

const pages = [
  { name: "Profile", href: "/settings/profile", icon: User },
  { name: "Account", href: "/settings/account", icon: Settings2 },
  { name: "Preferences", href: "/settings/preferences", icon: MonitorCog },
] as const;

export function SettingsNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Settings" className="flex gap-1 @3xl:flex-col">
      {pages.map(({ name, href, icon: Icon }) => {
        const isCurrent = pathname === href;

        return (
          <Button
            key={href}
            asChild
            variant={isCurrent ? "secondary" : "ghost"}
            className="flex-1 @3xl:flex-none @3xl:justify-start"
          >
            <Link href={href} aria-current={isCurrent ? "page" : undefined}>
              <Icon className="hidden @sm:block" />
              {name}
            </Link>
          </Button>
        );
      })}
    </nav>
  );
}
