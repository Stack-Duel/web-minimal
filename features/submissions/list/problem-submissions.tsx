"use client";

import { useUser } from "@auth0/nextjs-auth0/client";
import { SubmissionFilters } from "../filters/submission-filters";
import { SubmissionList } from "./submission-list";

export function ProblemSubmissions({ slug }: { slug: string }) {
  const { user } = useUser();

  return user ? (
    <div className="grid items-start gap-4 lg:grid-cols-[1fr_18rem]">
      <div className="lg:order-last">
        <SubmissionFilters />
      </div>
      <SubmissionList slug={slug} />
    </div>
  ) : null;
}
