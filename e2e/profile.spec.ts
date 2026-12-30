import { expect, test } from "@playwright/test";
import { chooseLanguages, createProfile, uniqueName } from "./support/profile";
import { signIn } from "./support/sign-in";

const imageUrl = "https://images.invalid/avatar.png";

test(
  "a player hides their profile from visitors",
  { tag: "@critical" },
  async ({ page, browser }) => {
    const username = uniqueName("hider");
    const token = await signIn(page);
    await createProfile(token, { username, bio: "Likes graphs" });
    await chooseLanguages(token, ["python"]);
    const visitorContext = await browser.newContext();
    const visitor = await visitorContext.newPage();
    await visitor.goto(`/profile/${username}`);
    await expect(visitor.getByText("Likes graphs")).toBeVisible();
    await expect(
      visitor
        .getByRole("list", { name: "Languages, best first" })
        .getByRole("listitem"),
    ).toHaveText(["Python"]);

    await page.goto("/settings/profile");
    await page.getByRole("button", { name: "Make private" }).click();
    await expect(page.getByText("Your profile is private.")).toBeVisible();

    await visitor.reload();
    await expect(visitor.getByText("This profile is private.")).toBeVisible();
    const banner = visitor.locator("[data-slot=banner]");
    await expect(banner).toBeVisible();
    await expect(banner).toHaveCSS("background-image", /repeating-linear/);
    await expect(visitor.getByRole("heading", { name: username })).toBeVisible();
    await expect(visitor.getByText("Likes graphs")).toBeHidden();
    await visitorContext.close();

    await page.goto(`/profile/${username}`);
    await expect(page.getByText("Likes graphs")).toBeVisible();
  },
);

test("a player clears their bio and keeps their picture", async ({ page }) => {
  const username = uniqueName("clearer");
  const token = await signIn(page);
  await createProfile(token, {
    username,
    bio: "Likes graphs",
    imageUrl,
  });
  await page.goto("/settings/profile");
  await page.getByRole("textbox", { name: "Bio" }).clear();
  const saved = page.waitForResponse(
    (response) =>
      response.url().endsWith("/api/v1/me") &&
      response.request().method() === "PUT",
  );
  await page.getByRole("button", { name: "Save changes" }).click();
  expect(await (await saved).json()).toMatchObject({ bio: null, imageUrl });

  await page.goto(`/profile/${username}`);
  await expect(page.getByText("No bio yet.")).toBeVisible();
});

test("a long bio opens and closes", async ({ page }) => {
  const username = uniqueName("writer");
  const token = await signIn(page);
  await createProfile(token, { username, bio: "word ".repeat(99) });
  await page.goto(`/profile/${username}`);
  const bio = page.getByText(/^word word/);
  const shortHeight = (await bio.boundingBox())!.height;

  await page.getByRole("button", { name: "Show more" }).click();
  await expect
    .poll(async () => (await bio.boundingBox())!.height)
    .toBeGreaterThan(shortHeight);

  await page.getByRole("button", { name: "Show less" }).click();
  await expect
    .poll(async () => (await bio.boundingBox())!.height)
    .toBe(shortHeight);
});

test("a missing player is explained", async ({ page }) => {
  await page.goto("/profile/nobody-here");
  await expect(page.getByText("Player not found")).toBeVisible();
});
