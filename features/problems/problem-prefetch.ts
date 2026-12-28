import "server-only";
import { dehydrate } from "@tanstack/react-query";
import { cacheLife } from "next/cache";
import { getQueryClient } from "@/shared/api/query-client";
import { initialProblemListState } from "./problem-list-store";
import { problemListQuery, problemQuery } from "./problem-queries";

export async function prefetchProblemList() {
  "use cache";
  cacheLife("minutes");

  const queryClient = getQueryClient();
  await queryClient.fetchQuery(problemListQuery(initialProblemListState));
  return dehydrate(queryClient);
}

export async function prefetchProblem(slug: string) {
  "use cache";
  cacheLife("minutes");

  const queryClient = getQueryClient();
  const problem = await queryClient.fetchQuery(problemQuery(slug));
  return { title: problem?.title, state: dehydrate(queryClient) };
}
