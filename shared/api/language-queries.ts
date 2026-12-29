import { queryOptions } from "@tanstack/react-query";
import { authApi } from "./auth-client";
import { ApiError, api } from "./client";

export const languagesQuery = queryOptions({
  queryKey: ["languages"],
  queryFn: async ({ signal }) => {
    const { data, response } = await api.GET("/api/v1/languages", { signal });

    if (!data) {
      throw new ApiError(response.status);
    }

    return data;
  },
});

export const myLanguagesQuery = queryOptions({
  queryKey: ["me", "languages"],
  queryFn: async ({ signal }) => {
    const { data, response } = await authApi.GET("/api/v1/me/languages", {
      signal,
    });

    if (!data) {
      throw new ApiError(response.status);
    }

    return data;
  },
});
