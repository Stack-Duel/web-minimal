import type { Schemas } from "@/shared/api/client";
import { Markdown } from "@/shared/ui/markdown";
import { DifficultyBadge } from "../components/difficulty-badge";
import { ProblemTags } from "../components/problem-tags";

type ProblemDescriptionProps = {
  problem: Schemas["ProblemDetail"];
};

export function ProblemDescription({ problem }: ProblemDescriptionProps) {
  return (
    <article className="flex flex-col gap-4 p-4">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold">{problem.title}</h1>
        <DifficultyBadge tier={problem.difficultyTier} />
      </div>
      <Markdown>{problem.question}</Markdown>
      <ProblemTags tags={problem.tags} />
    </article>
  );
}
