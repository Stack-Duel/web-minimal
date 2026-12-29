import "server-only";
import { dehydrate } from "@tanstack/react-query";
import { cacheLife } from "next/cache";
import { getQueryClient } from "@/shared/api/query-client";
import { initialListParams } from "../list/problem-list-store";
import { problemListQuery } from "./problem-queries";

export async function prefetchProblemList() {
  "use cache";
  cacheLife("minutes");

  const queryClient = getQueryClient();
  await queryClient.fetchQuery(problemListQuery(initialListParams));
  return dehydrate(queryClient);
}
