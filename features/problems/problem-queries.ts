import { queryOptions } from "@tanstack/react-query";
import { ApiError, api } from "@/shared/api/client";
import type { ProblemListState } from "./problem-list-store";

const PAGE_SIZE = 20;

export const problemListQuery = (params: ProblemListState) =>
  queryOptions({
    queryKey: ["problems", "list", params],
    queryFn: async ({ signal }) => {
      const { data, response } = await api.GET("/api/v1/problems", {
        params: {
          query: {
            page: params.page,
            size: PAGE_SIZE,
            search: params.search || undefined,
            tier: params.tiers,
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

export const problemQuery = (slug: string) =>
  queryOptions({
    queryKey: ["problems", "detail", slug],
    queryFn: async ({ signal }) => {
      const { data, response } = await api.GET("/api/v1/problems/{slug}", {
        params: { path: { slug } },
        signal,
      });

      if (response.status === 404) {
        return null;
      }

      if (!data) {
        throw new ApiError(response.status);
      }

      return data;
    },
  });
