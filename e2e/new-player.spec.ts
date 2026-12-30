import { expect, test } from "@playwright/test";
import { createProfile } from "./support/profile";
import { signIn } from "./support/sign-in";

test(
  "a new player picks a username and languages and reaches the problems",
  { tag: ["@smoke", "@critical"] },
  async ({ page }) => {
    await signIn(page);
    await page.goto("/welcome");
    await page.getByRole("textbox", { name: "Username" }).fill("newbie");
    await page.getByRole("button", { name: "Create profile" }).click();
    await page.getByRole("checkbox", { name: "Python" }).check();
    await page.getByRole("button", { name: "Finish setup" }).click();

    await expect(page).toHaveURL("/problems");
    await expect(page.getByRole("button", { name: "newbie" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Two Sum" })).toBeVisible();
  },
);

test("a returning player finishes setup without choosing languages", async ({
  page,
}) => {
  await createProfile(await signIn(page), { username: "skipper" });
  await page.goto("/welcome");
  await expect(
    page.getByRole("heading", { name: "Which languages do you know?" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Skip for now" }).click();
  await expect(page).toHaveURL("/problems");

  await page.goto("/welcome");
  await expect(page).toHaveURL("/problems");
});
