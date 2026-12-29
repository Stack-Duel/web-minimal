import { mutationOptions, queryOptions } from "@tanstack/react-query";
import { authApi } from "@/shared/api/auth-client";
import { ApiError, type Schemas } from "@/shared/api/client";
import { playersKey } from "./player-queries";

export type MyProfile = Schemas["MyUserProfile"];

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

export const saveProfileMutation = mutationOptions({
  mutationFn: async (body: Schemas["UpsertMyProfileRequest"]) => {
    const { data, response } = await authApi.PUT("/api/v1/me", { body });

    if (!data) {
      throw new ApiError(response.status);
    }

    return data;
  },
  onSuccess: (profile, _body, _result, { client }) => {
    client.setQueryData(myProfileQuery.queryKey, profile);
    void client.invalidateQueries({ queryKey: playersKey });
  },
});

export const saveVisibilityMutation = mutationOptions({
  mutationFn: async (isPrivate: boolean) => {
    const { data, response } = await authApi.PUT("/api/v1/me/visibility", {
      body: { isPrivate },
    });

    if (!data) {
      throw new ApiError(response.status);
    }

    return data;
  },
  onSuccess: (profile, _isPrivate, _result, { client }) => {
    client.setQueryData(myProfileQuery.queryKey, profile);
    void client.invalidateQueries({ queryKey: playersKey });
  },
});
