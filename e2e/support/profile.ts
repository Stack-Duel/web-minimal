import { testEnv } from "./test-env";

type Profile = { username: string; bio?: string; imageUrl?: string };

export const uniqueName = (name: string) =>
  `${name}-${crypto.randomUUID().slice(0, 8)}`;

async function put(token: string, path: string, body: object) {
  const response = await fetch(`${testEnv.NEXT_PUBLIC_API_URL}${path}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error(`Saving ${path} failed with ${response.status}.`);
  }
}

export const createProfile = (token: string, profile: Profile) =>
  put(token, "/api/v1/me", profile);

export const chooseLanguages = (token: string, languages: string[]) =>
  put(token, "/api/v1/me/languages", { languages });

export const makePrivate = (token: string) =>
  put(token, "/api/v1/me/visibility", { isPrivate: true });
