import { expect, test } from "@playwright/test";
import { signIn } from "./support/sign-in";

test(
  "a player opens a problem, writes a solution and views submissions",
  { tag: "@critical" },
  async ({ page }) => {
    await signIn(page);
    await page.goto("/problems");
    await page.getByRole("link", { name: "Two Sum" }).click();
    await expect(page).toHaveURL("/problems/two-sum/solve");

    await expect(page.getByText("nums = [2,7,11,15]")).toBeVisible();
    await expect(
      page.getByRole("textbox", { name: "Code editor" }),
    ).toHaveText(/function solve/);
    await page.getByRole("textbox", { name: "Code editor" }).fill("return 1;");
    await page.getByRole("link", { name: "View Submissions" }).click();
    await expect(page).toHaveURL("/problems/two-sum");
    await expect(page.getByRole("heading", { name: "Two Sum" })).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Submissions", exact: true }),
    ).toBeVisible();
  },
);
