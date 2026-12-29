import { expect, test } from "@playwright/test";
import { signIn } from "./support/sign-in";

test("opens a problem from the table", async ({ page }) => {
  await page.goto("/problems");
  await page.getByRole("link", { name: "Two Sum" }).click();

  await expect(page).toHaveURL("/problems/two-sum");
  await expect(page.getByRole("heading", { name: "Two Sum" })).toBeVisible();
  await expect(
    page.getByText("Easy").filter({ visible: true }),
  ).toBeVisible();
  await expect(page.getByRole("list", { name: "Tags" })).toContainText(
    "hashing",
  );
  await expect(page.locator("strong")).toHaveText("indices");
});

test("hides submissions when signed out", async ({ page }) => {
  const profile = page.waitForResponse("**/auth/profile");
  await page.goto("/problems/two-sum");
  await profile;

  await expect(page.getByRole("link", { name: "Solve" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Submissions" })).toHaveCount(
    0,
  );
});

test("shows submissions and filters when signed in", async ({ page }) => {
  await signIn(page);
  await page.goto("/problems/two-sum");

  await expect(
    page.getByRole("heading", { name: "Submissions", exact: true }),
  ).toBeVisible();
  await page.getByRole("radio", { name: "My submissions" }).click();
  await expect(
    page.getByRole("radio", { name: "My submissions" }),
  ).toBeChecked();
  await expect(page.getByText("No submissions yet.")).toBeVisible();
});

test("says when a problem does not exist", async ({ page }) => {
  await page.goto("/problems/missing");

  await expect(page.getByText("Problem not found")).toBeVisible();
});
