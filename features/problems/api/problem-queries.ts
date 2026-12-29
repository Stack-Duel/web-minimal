import { queryOptions } from "@tanstack/react-query";
import { ApiError, api } from "@/shared/api/client";
import type { ProblemListParams } from "../list/problem-list-store";

export const problemListQuery = (params: ProblemListParams) =>
  queryOptions({
    queryKey: ["problems", "list", params],
    queryFn: async ({ signal }) => {
      const { data, response } = await api.GET("/api/v1/problems", {
        params: {
          query: {
            page: params.page,
            size: params.pageSize,
            search: params.search || undefined,
            tier: params.tiers,
            tags: params.tags,
            matchAllTags: params.matchAllTags || undefined,
            orderBy: params.orderBy,
            timestamp: params.timestamp,
          },
        },
        signal,
      });

      if (!data) {
        throw new ApiError(response.status);
      }

      return data;
    },
  });
