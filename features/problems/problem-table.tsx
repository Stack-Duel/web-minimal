"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useShallow } from "zustand/react/shallow";
import type { Schemas } from "@/shared/api/client";
import { Badge } from "@/shared/ui/badge";
import { LoadError } from "@/shared/ui/load-error";
import { TableCell, TableRow } from "@/shared/ui/table";
import { DifficultyBadge } from "./difficulty-badge";
import {
  addTag,
  selectListParams,
  useProblemListStore,
} from "./problem-list-store";
import { ProblemPagination } from "./problem-pagination";
import { problemListQuery } from "./problem-queries";
import { ProblemTableFrame } from "./problem-table-frame";
import { ProblemTableSkeleton } from "./problem-table-skeleton";

function ProblemRow({ problem }: { problem: Schemas["ProblemListItem"] }) {
  return (
    <TableRow>
      <TableCell className="font-medium">{problem.title}</TableCell>
      <TableCell>
        <DifficultyBadge tier={problem.difficultyTier} />
      </TableCell>
      <TableCell>
        <div className="flex gap-1">
          {problem.tags.map((tag) => (
            <Badge
              key={tag}
              asChild
              variant="outline"
              className="cursor-pointer text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <button
                type="button"
                aria-label={`Filter by tag ${tag}`}
                onClick={() => addTag(tag)}
              >
                {tag}
              </button>
            </Badge>
          ))}
        </div>
      </TableCell>
    </TableRow>
  );
}

export function ProblemTable() {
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
    return <ProblemTableSkeleton />;
  }

  return (
    <>
      <ProblemTableFrame isUpdating={isPlaceholderData}>
        {data.results.length > 0 ? (
          data.results.map((problem) => (
            <ProblemRow key={problem.id} problem={problem} />
          ))
        ) : (
          <TableRow>
            <TableCell colSpan={3} className="h-24 text-center">
              No problems match these filters.
            </TableCell>
          </TableRow>
        )}
      </ProblemTableFrame>
      <ProblemPagination
        page={Number(data.page)}
        totalPages={Number(data.totalPages)}
        isUpdating={isPlaceholderData}
      />
    </>
  );
}
