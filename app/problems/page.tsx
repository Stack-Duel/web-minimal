import { HydrationBoundary } from "@tanstack/react-query";
import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { ProblemFilters } from "@/features/problems/problem-filters";
import { ProblemList } from "@/features/problems/problem-list";
import { ProblemListSkeleton } from "@/features/problems/problem-list-skeleton";
import { prefetchProblemList } from "@/features/problems/problem-prefetch";
import { PageHeader } from "@/shared/layout/page-header";

export const metadata: Metadata = {
  title: "Problems",
  description: "Browse coding problems across every difficulty tier.",
};

async function PrefetchedProblemList() {
  await connection();
  const state = await prefetchProblemList().catch(() => undefined);

  return (
    <HydrationBoundary state={state}>
      <ProblemList />
    </HydrationBoundary>
  );
}

export default function ProblemsPage() {
  return (
    <>
      <PageHeader current="Problems" />
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-4 pt-4 pb-10">
        <h1 className="text-3xl font-bold">Problems</h1>
        <ProblemFilters />
        <Suspense fallback={<ProblemListSkeleton />}>
          <PrefetchedProblemList />
        </Suspense>
      </main>
    </>
  );
}
