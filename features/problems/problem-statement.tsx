"use client";

import { useQuery } from "@tanstack/react-query";
import { Badge } from "@/shared/ui/badge";
import { LoadError } from "@/shared/ui/load-error";
import { problemQuery } from "./problem-queries";
import { ProblemStatementSkeleton } from "./problem-statement-skeleton";

export function ProblemStatement({ slug }: { slug: string }) {
  const { data: problem, isError, refetch } = useQuery(problemQuery(slug));

  if (isError) {
    return (
      <LoadError
        message="This problem could not be loaded."
        onRetry={() => refetch()}
      />
    );
  }

  if (problem === undefined) {
    return <ProblemStatementSkeleton />;
  }

  if (problem === null) {
    return <p>This problem does not exist.</p>;
  }

  return (
    <article className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">{problem.title}</h1>
      <div className="flex flex-wrap gap-2">
        <Badge variant="secondary">{problem.difficultyTier}</Badge>
        {problem.tags.map((tag) => (
          <Badge key={tag} variant="outline">
            {tag}
          </Badge>
        ))}
      </div>
      <p className="whitespace-pre-wrap leading-7">{problem.question}</p>
    </article>
  );
}
