import { expect, test } from "@playwright/test";
import { createProfile } from "./support/profile";
import { signIn } from "./support/sign-in";

test(
  "a player edits their profile and ranks their languages",
  { tag: "@critical" },
  async ({ page }) => {
    await createProfile(await signIn(page), "ranker");
    await page.goto("/settings");
    await expect(page).toHaveURL("/settings/profile");
    await page.getByRole("textbox", { name: "Bio" }).fill("Likes graphs");
    await page.getByRole("button", { name: "Save changes" }).click();
    await expect(
      page.getByRole("dialog", { name: "Profile saved" }),
    ).toBeVisible();

    await page.getByRole("link", { name: "Preferences" }).click();
    await page.getByRole("checkbox", { name: "Java", exact: true }).check();
    await page.getByRole("checkbox", { name: "Python" }).check();
    const order = page.getByRole("list", { name: "Languages, best first" });
    await expect(order.getByRole("listitem")).toHaveText(["1Java", "2Python"]);

    await page.getByRole("button", { name: "Reorder Python" }).focus();
    await page.keyboard.press("Space");
    await expect(page.locator("[data-dragging=true]")).toBeVisible();
    await page.keyboard.press("ArrowUp");
    await expect(page.getByText(/python was moved over.*java/i)).toBeAttached();
    await page.keyboard.press("Space");
    await expect(order.getByRole("listitem")).toHaveText(["1Python", "2Java"]);
    await page.getByRole("button", { name: "Save changes" }).click();
    await expect(
      page.getByRole("dialog", { name: "Languages saved" }),
    ).toBeVisible();

    await page.goto("/profile/ranker");
    await expect(page.getByText("Likes graphs")).toBeVisible();
    await expect(order.getByRole("listitem")).toHaveText(["Python", "Java"]);

    await page.goto("/problems/two-sum/solve");
    await expect(page.getByRole("combobox", { name: "Language" })).toHaveText(
      "Python",
    );
    const version = page.getByRole("combobox", { name: "Version" });
    await expect(version).toHaveText("3.15");
    await version.click();
    await page.getByRole("option", { name: "3.14" }).click();
    await page.reload();
    await expect(version).toHaveText("3.14");
  },
);
