import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getProblem } from "@/features/problems/api/get-problem";
import { ProblemDescription } from "@/features/problems/detail/problem-description";
import { links } from "@/shared/links";
import { Skeleton } from "@/shared/ui/skeleton";
import { SolveShell } from "./solve-shell";

type SolvePageProps = PageProps<"/problems/[slug]/solve">;

export async function generateMetadata({
  params,
}: SolvePageProps): Promise<Metadata> {
  const { slug } = await params;
  const problem = await getProblem(slug).catch(() => null);
  return {
    title: problem ? `Solve ${problem.title}` : "Solve",
    alternates: { canonical: links.problem(slug) },
  };
}

async function Solver({ params }: Pick<SolvePageProps, "params">) {
  const { slug } = await params;
  const problem = await getProblem(slug);

  if (!problem) {
    notFound();
  }

  return (
    <SolveShell
      key={problem.slug}
      slug={problem.slug}
      title={problem.title}
      setups={problem.setups}
      description={<ProblemDescription problem={problem} />}
    />
  );
}

export default function SolvePage({ params }: SolvePageProps) {
  return (
    <Suspense
      fallback={
        <div
          role="status"
          aria-label="Loading problem"
          className="flex h-svh flex-col gap-2 p-2 md:h-[calc(100svh-1rem)] md:p-4"
        >
          <Skeleton className="h-10" />
          <Skeleton className="flex-1 rounded-lg" />
        </div>
      }
    >
      <Solver params={params} />
    </Suspense>
  );
}
