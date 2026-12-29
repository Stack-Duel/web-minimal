import { queryOptions } from "@tanstack/react-query";
import { ApiError, api } from "@/shared/api/client";

export const playersKey = ["players"];

export const playerQuery = (username: string) =>
  queryOptions({
    queryKey: [...playersKey, username, "profile"],
    queryFn: async ({ signal }) => {
      const { data, response } = await api.GET("/api/v1/users/{username}", {
        params: { path: { username } },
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

export const playerLanguagesQuery = (username: string) =>
  queryOptions({
    queryKey: [...playersKey, username, "languages"],
    queryFn: async ({ signal }) => {
      const { data, response } = await api.GET(
        "/api/v1/users/{username}/languages",
        { params: { path: { username } }, signal },
      );

      if (!data) {
        throw new ApiError(response.status);
      }

      return data;
    },
  });
