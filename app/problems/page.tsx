import { HydrationBoundary } from "@tanstack/react-query";
import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { prefetchProblemList } from "@/features/problems/api/problem-prefetch";
import { ProblemSearch } from "@/features/problems/list/problem-search";
import { ProblemTable } from "@/features/problems/list/problem-table";
import { ProblemTableSkeleton } from "@/features/problems/list/problem-table-skeleton";
import { ProblemToolbar } from "@/features/problems/list/problem-toolbar";
import { PageHeader } from "@/shared/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";

export const metadata: Metadata = {
  title: "Problems",
  alternates: { canonical: "/problems" },
  description: "Browse coding problems across every difficulty tier.",
};

async function PrefetchedProblemTable() {
  await connection();
  const state = await prefetchProblemList().catch(() => undefined);

  return (
    <HydrationBoundary state={state}>
      <ProblemTable />
    </HydrationBoundary>
  );
}

export default function ProblemsPage() {
  return (
    <>
      <PageHeader current="Problems" />
      <main className="px-2 pb-2 md:px-4 md:pb-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-4">
            <CardTitle>
              <h1>Problems</h1>
            </CardTitle>
            <ProblemSearch />
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <ProblemToolbar />
            <Suspense fallback={<ProblemTableSkeleton />}>
              <PrefetchedProblemTable />
            </Suspense>
          </CardContent>
        </Card>
      </main>
    </>
  );
}
