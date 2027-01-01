import { expect } from "@playwright/test";
import { testEnv } from "./test-env";

export async function submitCode(
  token: string,
  slug: string,
  sourceCode: string,
) {
  const url = `${testEnv.NEXT_PUBLIC_API_URL}/api/v1/problems/${slug}`;
  const { setups } = await (await fetch(url)).json();
  const setup = setups.find(
    ({ language }: { language: string }) => language === "javascript",
  );
  const response = await fetch(`${url}/setups/${setup.id}/submissions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ kind: "Submit", sourceCode }),
  });

  if (!response.ok) {
    throw new Error(`Submitting code failed with ${response.status}.`);
  }

  const { id } = await response.json();
  await expect
    .poll(
      async () => {
        const submission = await fetch(
          `${testEnv.NEXT_PUBLIC_API_URL}/api/v1/submissions/${id}`,
          { headers: { Authorization: `Bearer ${token}` } },
        );
        return (await submission.json()).completedAt;
      },
      { timeout: 15_000 },
    )
    .toBeTruthy();
}
