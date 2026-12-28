import Link from "next/link";
import { links } from "@/shared/links";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";

export function Hero() {
  return (
    <section className="relative">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] mask-[linear-gradient(to_bottom,black,transparent)] bg-size-[3.5rem_3.5rem]"
      />
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 pt-24 pb-16 text-center">
        <Badge variant="outline" className="h-8 gap-2 bg-background px-4 text-sm">
          <span aria-hidden className="size-1.5 rounded-full bg-primary" />
          Alpha release
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          Stop Coding Alone
        </h1>
        <p className="max-w-xl text-lg text-balance text-muted-foreground">
          Turn practicing data structures and algorithms into a battle. Go
          head-to-head with other developers, race to solve coding challenges,
          and climb the ranks to prove your skill.
        </p>
        <div className="flex gap-3">
          <Button asChild size="lg" className="px-5">
            <a href={links.signUp}>Play now</a>
          </Button>
          <Button asChild size="lg" variant="outline" className="px-5">
            <Link href={links.problems}>Browse problems</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
