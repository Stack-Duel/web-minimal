import Link from "next/link";
import { links } from "@/shared/links";
import { Button } from "@/shared/ui/button";
import { BackgroundRipple } from "./background-ripple";

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden">
      <BackgroundRipple />
      <div className="pointer-events-none relative z-10 flex flex-col items-center gap-5 px-4 py-34 text-center *:pointer-events-auto">
        <span className="inline-flex items-center gap-2 rounded-full border bg-background/60 px-4 py-1.5 text-sm backdrop-blur-md">
          <span aria-hidden className="size-1.5 rounded-full bg-primary" />
          Alpha Release
        </span>
        <h1 className="max-w-[25ch] text-3xl font-bold md:text-4xl lg:text-6xl">
          Stop Coding Alone
        </h1>
        <p className="mx-auto max-w-xs text-muted-foreground sm:max-w-md md:max-w-lg lg:max-w-2xl">
          Turn practicing data structures and algorithms into a battle. Go
          head-to-head with other developers, race to solve coding challenges,
          and climb the ranks to prove your skill.
        </p>
        <div className="flex items-center gap-3">
          <Button asChild size="lg" className="w-40">
            <a href={links.signUp}>Play Now</a>
          </Button>
          <Button asChild size="lg" variant="secondary" className="w-40">
            <Link href={links.problems}>Browse Problems</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
