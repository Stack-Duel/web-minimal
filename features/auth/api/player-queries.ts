import { queryOptions } from "@tanstack/react-query";
import { authApi } from "@/shared/api/auth-client";
import { ApiError, api } from "@/shared/api/client";
import {
  checkUntilFinished,
  submissionsKey,
} from "@/shared/submissions/submission-history";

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

const RECENT_SUBMISSIONS = 10;

const clientFor = (isMe: boolean) => (isMe ? authApi : api);

export const playerSubmissionsQuery = (username: string, isMe: boolean) =>
  queryOptions({
    queryKey: [...submissionsKey, "player", username, isMe],
    queryFn: async ({ signal }) => {
      const { data, response } = await clientFor(isMe).GET(
        "/api/v1/users/{username}/submissions",
        {
          params: {
            path: { username },
            query: { size: RECENT_SUBMISSIONS },
          },
          signal,
        },
      );

      if (!data) {
        throw new ApiError(response.status);
      }

      return data.results;
    },
    refetchInterval: ({ state }) => checkUntilFinished(state.data),
  });

export const playerSubmissionDaysQuery = (username: string, isMe: boolean) =>
  queryOptions({
    queryKey: [...submissionsKey, "player", username, isMe, "days"],
    queryFn: async ({ signal }) => {
      const { data, response } = await clientFor(isMe).GET(
        "/api/v1/users/{username}/submission-days",
        { params: { path: { username } }, signal },
      );

      if (!data) {
        throw new ApiError(response.status);
      }

      return data;
    },
  });
