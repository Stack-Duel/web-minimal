import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";
import { createProfile } from "./support/profile";
import { signIn } from "./support/sign-in";

const needsProfile = /^\/(profile|settings)/;

const pages: { path: string; ready: (page: Page) => Promise<void> }[] = [
  {
    path: "/",
    ready: (page) => expect(page.getByRole("heading", { level: 1 })).toBeVisible(),
  },
  {
    path: "/welcome",
    ready: (page) =>
      expect(page.getByRole("textbox", { name: "Username" })).toBeVisible(),
  },
  {
    path: "/problems",
    ready: (page) =>
      expect(page.getByRole("link", { name: "Two Sum" })).toBeVisible(),
  },
  {
    path: "/profile/axe",
    ready: (page) => expect(page.getByText("No languages yet.")).toBeVisible(),
  },
  {
    path: "/settings/profile",
    ready: (page) =>
      expect(page.getByRole("textbox", { name: "Bio" })).toBeVisible(),
  },
  {
    path: "/settings/account",
    ready: (page) =>
      expect(page.getByRole("heading", { name: "Account" })).toBeVisible(),
  },
  {
    path: "/settings/preferences",
    ready: async (page) => {
      await page.getByRole("checkbox", { name: "Python" }).check();
      await page.getByRole("checkbox", { name: "Java", exact: true }).check();
      await expect(
        page.getByRole("button", { name: "Reorder Python" }),
      ).toBeVisible();
    },
  },
  {
    path: "/problems/two-sum",
    ready: (page) => expect(page.getByText("No submissions yet.")).toBeVisible(),
  },
  {
    path: "/problems/two-sum/solve",
    ready: (page) =>
      expect(page.getByRole("tab", { name: "Code" })).toBeVisible(),
  },
];

const screens = [
  { name: "desktop", width: 1280, height: 800 },
  { name: "phone", width: 360, height: 740 },
];

for (const { path, ready } of pages) {
  for (const colorScheme of ["light", "dark"] as const) {
    for (const { name, ...viewport } of screens) {
      test(
        `${path} is accessible in ${colorScheme} mode on ${name}`,
        { tag: "@accessibility" },
        async ({ page }) => {
          await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
          await page.setViewportSize(viewport);
          const token = await signIn(page);
          if (needsProfile.test(path)) {
            await createProfile(token, "axe");
          }
          await page.goto(path);
          await ready(page);

          const { violations } = await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
            .analyze();
          const summary = violations.map(({ id, nodes }) => ({
            id,
            elements: nodes.map(({ target, failureSummary }) =>
              `${target.join(" ")}: ${failureSummary}`,
            ),
          }));
          expect(summary).toEqual([]);
        },
      );
    }
  }
}
