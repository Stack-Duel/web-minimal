import { CodeXml } from "lucide-react";
import Link from "next/link";
import type { Schemas } from "@/shared/api/client";
import { links } from "@/shared/links";
import { Button } from "@/shared/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import { Markdown } from "@/shared/ui/markdown";
import { DifficultyBadge } from "../components/difficulty-badge";
import { ProblemTags } from "../components/problem-tags";

type ProblemOverviewProps = {
  problem: Schemas["ProblemDetail"];
};

export function ProblemOverview({ problem }: ProblemOverviewProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h1 className="text-xl font-semibold">{problem.title}</h1>
        </CardTitle>
        <DifficultyBadge tier={problem.difficultyTier} />
        <CardAction>
          <Button asChild size="lg">
            <Link href={links.solveProblem(problem.slug)}>
              <CodeXml data-icon="inline-start" />
              Solve
            </Link>
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <Markdown>{problem.question}</Markdown>
      </CardContent>
      {problem.tags.length > 0 && (
        <CardFooter>
          <ProblemTags tags={problem.tags} />
        </CardFooter>
      )}
    </Card>
  );
}
