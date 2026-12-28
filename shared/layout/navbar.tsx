import Link from "next/link";
import type { ReactNode } from "react";
import { links } from "@/shared/links";
import { Button } from "@/shared/ui/button";
import { Logo } from "./logo";

export function Navbar({ children }: { children: ReactNode }) {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center gap-1 px-4 sm:gap-8">
        <Link href={links.home} className="shrink-0">
          <Logo />
        </Link>
        <Button asChild variant="ghost" size="lg" className="px-1.5 sm:px-2.5">
          <Link href={links.problems}>Problems</Link>
        </Button>
        <div className="ml-auto">{children}</div>
      </nav>
    </header>
  );
}
