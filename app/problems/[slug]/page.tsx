import { HydrationBoundary } from "@tanstack/react-query";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { CodeEditor } from "@/features/editor/code-editor";
import { prefetchProblem } from "@/features/problems/problem-prefetch";
import { ProblemStatement } from "@/features/problems/problem-statement";
import { ProblemStatementSkeleton } from "@/features/problems/problem-statement-skeleton";
import { PageHeader } from "@/shared/layout/page-header";
import { links } from "@/shared/links";
import { Skeleton } from "@/shared/ui/skeleton";

type ProblemPageProps = PageProps<"/problems/[slug]">;

async function loadProblem(params: ProblemPageProps["params"]) {
  await connection();
  const { slug } = await params;
  const prefetched = await prefetchProblem(slug).catch(() => undefined);
  return { slug, prefetched };
}

export async function generateMetadata({
  params,
}: ProblemPageProps): Promise<Metadata> {
  const { prefetched } = await loadProblem(params);
  return { title: prefetched?.title ?? "Problem" };
}

async function ProblemWorkspace({ params }: Pick<ProblemPageProps, "params">) {
  const { slug, prefetched } = await loadProblem(params);

  if (prefetched && !prefetched.title) {
    notFound();
  }

  return (
    <>
      <HydrationBoundary state={prefetched?.state}>
        <ProblemStatement slug={slug} />
      </HydrationBoundary>
      <CodeEditor slug={slug} />
    </>
  );
}

async function ProblemTitle({ params }: Pick<ProblemPageProps, "params">) {
  const { prefetched } = await loadProblem(params);
  return prefetched?.title ?? "Problem";
}

export default function ProblemPage({ params }: ProblemPageProps) {
  return (
    <>
      <PageHeader
        parents={[{ name: "Problems", href: links.problems }]}
        current={
          <Suspense fallback={<Skeleton className="h-4 w-32" />}>
            <ProblemTitle params={params} />
          </Suspense>
        }
      />
      <main className="grid w-full flex-1 gap-6 px-4 pb-4 lg:grid-cols-2">
        <Suspense fallback={<ProblemStatementSkeleton />}>
          <ProblemWorkspace params={params} />
        </Suspense>
      </main>
    </>
  );
}
