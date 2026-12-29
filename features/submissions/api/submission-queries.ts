import { infiniteQueryOptions } from "@tanstack/react-query";
import type { SubmissionPage } from "./submission";
import type { SubmissionFilters } from "../filters/submission-filter-store";

async function fetchSubmissions(page: number): Promise<SubmissionPage> {
  return { results: [], page, hasNext: false };
}

export const submissionsQuery = (slug: string, filters: SubmissionFilters) =>
  infiniteQueryOptions({
    queryKey: ["submissions", slug, filters],
    queryFn: ({ pageParam }) => fetchSubmissions(pageParam),
    initialPageParam: 1,
    getNextPageParam: ({ page, hasNext }) => (hasNext ? page + 1 : undefined),
  });
