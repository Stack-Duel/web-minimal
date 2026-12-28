"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useShallow } from "zustand/react/shallow";
import type { Schemas } from "@/shared/api/client";
import { links } from "@/shared/links";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Empty, EmptyHeader, EmptyTitle } from "@/shared/ui/empty";
import { Item, ItemActions, ItemContent, ItemTitle } from "@/shared/ui/item";
import { LoadError } from "@/shared/ui/load-error";
import {
  changePage,
  selectListParams,
  useProblemListStore,
} from "./problem-list-store";
import { ProblemListSkeleton } from "./problem-list-skeleton";
import { problemListQuery } from "./problem-queries";

function ProblemRow({ problem }: { problem: Schemas["ProblemListItem"] }) {
  return (
    <li>
      <Item asChild className="rounded-none">
        <Link href={links.problem(problem.slug)}>
          <ItemContent>
            <ItemTitle className="text-base">
              {problem.title}
              {problem.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="hidden text-muted-foreground sm:inline-flex"
                >
                  {tag}
                </Badge>
              ))}
            </ItemTitle>
          </ItemContent>
          <ItemActions className="text-muted-foreground">
            {problem.difficultyTier}
          </ItemActions>
        </Link>
      </Item>
    </li>
  );
}

export function ProblemList() {
  const params = useProblemListStore(useShallow(selectListParams));
  const { data, isError, isPlaceholderData, refetch } = useQuery({
    ...problemListQuery(params),
    placeholderData: keepPreviousData,
  });

  if (isError) {
    return (
      <LoadError
        message="Problems could not be loaded."
        onRetry={() => refetch()}
      />
    );
  }

  if (!data) {
    return <ProblemListSkeleton />;
  }

  if (data.results.length === 0) {
    return (
      <Empty className="border border-solid">
        <EmptyHeader>
          <EmptyTitle>No problems match these filters.</EmptyTitle>
        </EmptyHeader>
      </Empty>
    );
  }

  return (
    <div className="flex flex-col gap-4" aria-busy={isPlaceholderData}>
      <ul className="divide-y overflow-hidden rounded-xl border">
        {data.results.map((problem) => (
          <ProblemRow key={problem.id} problem={problem} />
        ))}
      </ul>
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>
          Page {data.page} of {data.totalPages}
        </span>
        <div className="flex gap-2">
          <Button
            variant="outline"
            disabled={isPlaceholderData || !data.hasPrevious}
            onClick={() => changePage(-1)}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            disabled={isPlaceholderData || !data.hasNext}
            onClick={() => changePage(1)}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
