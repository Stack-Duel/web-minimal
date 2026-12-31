import { queryOptions } from "@tanstack/react-query";
import { ApiError, api } from "@/shared/api/client";

export const setupQuery = (slug: string, setupId: string) =>
  queryOptions({
    queryKey: ["problems", slug, "setups", setupId],
    staleTime: Infinity,
    queryFn: async ({ signal }) => {
      const { data, response } = await api.GET(
        "/api/v1/problems/{slug}/setups/{setupId}",
        { params: { path: { slug, setupId } }, signal },
      );

      if (!data) {
        throw new ApiError(response.status);
      }

      return data;
    },
  });
