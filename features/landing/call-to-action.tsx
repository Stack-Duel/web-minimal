import Link from "next/link";
import { links } from "@/shared/links";
import { Button } from "@/shared/ui/button";

export function CallToAction() {
  return (
    <section className="border-t py-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 text-center">
        <h2 className="text-2xl font-bold md:text-3xl">Ready to compete?</h2>
        <p className="max-w-md text-muted-foreground">
          Create a free account and jump into your first game in minutes.
        </p>
        <div className="flex items-center gap-3">
          <Button asChild size="lg">
            <a href={links.signUp}>Get Started Free</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href={links.problems}>Browse Problems</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
