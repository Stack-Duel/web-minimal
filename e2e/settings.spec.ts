import { expect, test } from "@playwright/test";
import { createProfile, uniqueName } from "./support/profile";
import { signIn } from "./support/sign-in";

test(
  "a player edits their profile and ranks their languages",
  { tag: "@critical" },
  async ({ page }) => {
    const username = uniqueName("ranker");
    await createProfile(await signIn(page), { username });
    await page.goto("/settings");
    await expect(page).toHaveURL("/settings/profile");
    await page.getByRole("textbox", { name: "Bio" }).fill("Likes graphs");
    await page.getByRole("button", { name: "Save changes" }).click();
    await expect(
      page.getByRole("dialog", { name: "Profile saved" }),
    ).toBeVisible();

    await page.getByRole("link", { name: "Preferences" }).click();
    const all = page.getByRole("checkbox", { name: "Select all languages" });
    await all.click();
    await expect(page.getByRole("checkbox", { checked: true })).toHaveCount(5);
    await all.click();
    await expect(
      page.getByText("Select at least one language to set an order."),
    ).toBeVisible();
    await page.getByRole("checkbox", { name: "Java", exact: true }).check();
    await page.getByRole("checkbox", { name: "Python" }).check();
    const order = page.getByRole("list", { name: "Languages, best first" });
    await expect(order.getByRole("listitem")).toHaveText(["1Java", "2Python"]);

    await page.getByRole("button", { name: "Reorder Python" }).focus();
    await page.keyboard.press("Space");
    await expect(page.locator("[data-dragging=true]")).toBeVisible();
    await expect(
      page.getByText(/python was moved over.*python/i),
    ).toBeAttached();
    await expect(async () => {
      await page.keyboard.press("ArrowUp");
      await expect(
        page.getByText(/python was moved over.*java/i),
      ).toBeAttached({ timeout: 500 });
    }).toPass({ timeout: 5_000 });
    await page.keyboard.press("Space");
    await expect(order.getByRole("listitem")).toHaveText(["1Python", "2Java"]);
    await page.getByRole("button", { name: "Save changes" }).click();
    await expect(
      page.getByRole("dialog", { name: "Languages saved" }),
    ).toBeVisible();

    await page.goto(`/profile/${username}`);
    await expect(page.getByText("Likes graphs")).toBeVisible();
    await expect(order.getByRole("listitem")).toHaveText(["Python", "Java"]);

    await page.goto("/problems/hello-world/solve");
    await expect(page.getByRole("combobox", { name: "Language" })).toHaveText(
      "Python",
    );
    const version = page.getByRole("combobox", { name: "Version" });
    await expect(version).toHaveText("3.14");
    await version.click();
    await page.getByRole("option", { name: "3.13" }).click();
    await page.reload();
    await expect(version).toHaveText("3.13");
  },
);

test("a signed out visitor is sent home from private pages", async ({
  page,
}) => {
  await page.goto("/settings/preferences");
  await expect(page).toHaveURL("/");
  await page.goto("/welcome");
  await expect(page).toHaveURL("/");
});
