import Link from "next/link";
import { links } from "@/shared/links";
import { Button } from "@/shared/ui/button";

export default function NotFound() {
  return (
    <main className="col-span-full flex flex-1 flex-col items-center justify-center gap-4 px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <Button asChild variant="outline" size="lg">
        <Link href={links.problems}>Browse problems</Link>
      </Button>
    </main>
  );
}
