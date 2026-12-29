import { testEnv } from "./test-env";

export async function createProfile(token: string, username: string) {
  const response = await fetch(`${testEnv.NEXT_PUBLIC_API_URL}/api/v1/me`, {
    method: "PUT",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({ username }),
  });

  if (!response.ok) {
    throw new Error(`Creating ${username} failed with ${response.status}.`);
  }
}
