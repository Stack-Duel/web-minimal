import { mutationOptions, queryOptions } from "@tanstack/react-query";
import { authApi } from "@/shared/api/auth-client";
import { ApiError } from "@/shared/api/client";

export const myProfileQuery = queryOptions({
  queryKey: ["me", "profile"],
  queryFn: async ({ signal }) => {
    const { data, response } = await authApi.GET("/api/v1/me", { signal });

    if (response.status === 404) {
      return null;
    }

    if (!data) {
      throw new ApiError(response.status);
    }

    return data;
  },
});

export const createProfileMutation = mutationOptions({
  mutationFn: async (username: string) => {
    const { data, response } = await authApi.PUT("/api/v1/me", {
      body: { username },
    });

    if (!data) {
      throw new ApiError(response.status);
    }

    return data;
  },
  onSuccess: (profile, _username, _result, { client }) => {
    client.setQueryData(myProfileQuery.queryKey, profile);
  },
});
