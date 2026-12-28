import { MenuIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { links } from "@/shared/links";
import { ModeToggle } from "@/shared/theme/mode-toggle";
import { Button } from "@/shared/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/shared/ui/sheet";
import { DiscordButton } from "./discord-button";
import { Logo } from "./logo";

const routes = [
  { name: "Home", href: links.home },
  { name: "Problems", href: links.problems },
];

type NavbarProps = {
  actions: ReactNode;
  menuFooter: ReactNode;
};

export function Navbar({ actions, menuFooter }: NavbarProps) {
  return (
    <header>
      <nav className="fixed inset-x-0 top-4 z-50 px-4">
        <div className="mx-auto grid max-w-6xl grid-cols-2 items-center gap-3 rounded-full border bg-background/60 px-6 py-3 backdrop-blur-md lg:grid-cols-3">
          <Link href={links.home} className="justify-self-start">
            <Logo />
          </Link>
          <ul className="hidden items-center gap-3 justify-self-center text-muted-foreground lg:flex">
            {routes.map(({ name, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="transition-colors hover:text-foreground"
                >
                  {name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2 justify-self-end lg:gap-3">
            <div className="hidden lg:block">{actions}</div>
            <DiscordButton />
            <ModeToggle />
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <MenuIcon aria-hidden />
                  <span className="sr-only">Open navigation menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>
                    <Logo />
                  </SheetTitle>
                  <SheetDescription className="sr-only">
                    Site navigation
                  </SheetDescription>
                </SheetHeader>
                <ul className="flex flex-col gap-2 px-2">
                  {routes.map(({ name, href }) => (
                    <li key={href}>
                      <SheetClose asChild>
                        <Button
                          asChild
                          variant="ghost"
                          className="w-full justify-start py-5"
                        >
                          <Link href={href}>{name}</Link>
                        </Button>
                      </SheetClose>
                    </li>
                  ))}
                </ul>
                <SheetFooter>{menuFooter}</SheetFooter>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </header>
  );
}
