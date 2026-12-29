import { mutationOptions } from "@tanstack/react-query";
import { authApi } from "@/shared/api/auth-client";
import { ApiError } from "@/shared/api/client";
import { myLanguagesQuery } from "@/shared/api/language-queries";
import { playersKey } from "./player-queries";
import { myProfileQuery } from "./profile-queries";

export const saveLanguagesMutation = mutationOptions({
  mutationFn: async (languages: string[]) => {
    const { data, response } = await authApi.PUT("/api/v1/me/languages", {
      body: { languages },
    });

    if (!data) {
      throw new ApiError(response.status);
    }

    return data;
  },
  onSuccess: (languages, _slugs, _result, { client }) => {
    client.setQueryData(myLanguagesQuery.queryKey, languages);
    client.setQueryData(
      myProfileQuery.queryKey,
      (profile) => profile && { ...profile, isSetupComplete: true },
    );
    void client.invalidateQueries({ queryKey: playersKey });
  },
});
