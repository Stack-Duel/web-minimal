"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { useShallow } from "zustand/react/shallow";
import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { LoadError } from "@/shared/ui/load-error";
import { Skeleton } from "@/shared/ui/skeleton";
import { SubmissionCard } from "./submission-card";
import {
  type SubmissionFilters,
  useSubmissionFilterStore,
} from "../filters/submission-filter-store";
import { submissionsQuery } from "../api/submission-queries";

const selectFilters = ({ owner, order }: SubmissionFilters) => ({
  owner,
  order,
});

function SubmissionResults({ slug }: { slug: string }) {
  const filters = useSubmissionFilterStore(useShallow(selectFilters));
  const {
    data,
    isError,
    refetch,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery(submissionsQuery(slug, filters));

  if (isError) {
    return (
      <LoadError
        message="Submissions could not be loaded."
        onRetry={() => refetch()}
      />
    );
  }

  if (!data) {
    return (
      <div role="status" aria-label="Loading submissions">
        <Skeleton className="h-40 rounded-xl" />
      </div>
    );
  }

  const submissions = data.pages.flatMap(({ results }) => results);

  if (submissions.length === 0) {
    return (
      <p className="py-8 text-center text-muted-foreground">
        No submissions yet.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {submissions.map((submission) => (
        <SubmissionCard key={submission.id} submission={submission} />
      ))}
      {hasNextPage && (
        <Button
          variant="outline"
          disabled={isFetchingNextPage}
          onClick={() => fetchNextPage()}
        >
          {isFetchingNextPage ? "Loading..." : "Load more"}
        </Button>
      )}
    </div>
  );
}

export function SubmissionList({ slug }: { slug: string }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2>Submissions</h2>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <SubmissionResults slug={slug} />
      </CardContent>
    </Card>
  );
}
