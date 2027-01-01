import { infiniteQueryOptions } from "@tanstack/react-query";
import { authApi } from "@/shared/api/auth-client";
import { ApiError } from "@/shared/api/client";
import {
  checkUntilFinished,
  submissionsKey,
} from "@/shared/submissions/submission-history";
import type { SubmissionFilters } from "../filters/submission-filter-store";

const PAGE_SIZE = 10;
const FORBIDDEN = 403;

export const isLocked = (error: Error | null) =>
  error instanceof ApiError && error.status === FORBIDDEN;

type PageParam = { page: number; timestamp?: string };

const firstPage: PageParam = { page: 1 };

export const submissionsQuery = (
  slug: string,
  { owner, order }: SubmissionFilters,
) =>
  infiniteQueryOptions({
    queryKey: [...submissionsKey, "problem", slug, owner, order],
    queryFn: async ({ pageParam, signal }) => {
      const { data, response } = await authApi.GET(
        "/api/v1/problems/{slug}/submissions",
        {
          params: {
            path: { slug },
            query: {
              ...pageParam,
              size: PAGE_SIZE,
              mine: owner === "me",
              oldestFirst: order === "oldest",
            },
          },
          signal,
        },
      );

      if (!data) {
        throw new ApiError(response.status);
      }

      return data;
    },
    retry: (failures, error) => failures < 1 && !isLocked(error),
    initialPageParam: firstPage,
    getNextPageParam: ({ page, hasNext }, pages): PageParam | undefined =>
      hasNext
        ? {
            page: Number(page) + 1,
            timestamp:
              order === "newest" ? pages[0].results[0]?.createdAt : undefined,
          }
        : undefined,
    refetchInterval: ({ state }) =>
      checkUntilFinished(state.data?.pages.flatMap(({ results }) => results)),
  });
