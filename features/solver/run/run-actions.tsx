"use client";

import { useUser } from "@auth0/nextjs-auth0/client";
import { links } from "@/shared/links";
import { Button } from "@/shared/ui/button";
import type { SubmissionKind } from "./submission-queries";

type RunActionsProps = {
  slug: string;
  canRun: boolean;
  onRun: (kind: SubmissionKind) => void;
};

const actions = [
  { kind: "Run", variant: "secondary" },
  { kind: "Submit", variant: "default" },
] as const;

export function RunActions({ slug, canRun, onRun }: RunActionsProps) {
  const { user, isLoading } = useUser();

  if (!user && !isLoading) {
    const returnTo = encodeURIComponent(links.solveProblem(slug));

    return (
      <Button asChild size="lg" className="px-4">
        <a href={`${links.logIn}?returnTo=${returnTo}`}>Log in to run code</a>
      </Button>
    );
  }

  return actions.map(({ kind, variant }) => (
    <Button
      key={kind}
      disabled={!user || !canRun}
      variant={variant}
      size="lg"
      className="px-4"
      onClick={() => onRun(kind)}
    >
      {kind}
    </Button>
  ));
}
