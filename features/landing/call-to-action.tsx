import { links } from "@/shared/links";
import { Button } from "@/shared/ui/button";

export function CallToAction() {
  return (
    <section className="border-t py-20">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 px-4 text-center">
        <h2 className="text-3xl font-bold">Ready to compete?</h2>
        <p className="text-muted-foreground">
          Create a free account and get started in minutes.
        </p>
        <Button asChild size="lg" className="px-5">
          <a href={links.signUp}>Get started free</a>
        </Button>
      </div>
    </section>
  );
}
