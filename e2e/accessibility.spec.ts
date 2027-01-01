import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";
import { createProfile, makePrivate, uniqueName } from "./support/profile";
import { createToken, signIn } from "./support/sign-in";
import { submitCode } from "./support/submissions";

type AccessiblePage = {
  name?: string;
  path: string;
  prepare?: (token: string, username: string) => Promise<void>;
  ready: (page: Page) => Promise<void>;
};

const finishAnimations = (page: Page) =>
  page.evaluate(async () => {
    const finite = document
      .getAnimations()
      .filter(
        ({ effect }) => effect?.getComputedTiming().endTime !== Infinity,
      );
    await Promise.allSettled(finite.map(({ finished }) => finished));
  });

const withProfile = (token: string, username: string) =>
  createProfile(token, { username });

const withSubmission = async (token: string, username: string) => {
  await createProfile(token, { username });
  await submitCode(
    token,
    "hello-world",
    'function helloWorld() { return "Hello, World!"; }',
  );
};

const pages: AccessiblePage[] = [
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
    name: "/welcome language step",
    path: "/welcome",
    prepare: withProfile,
    ready: async (page) => {
      await page.getByRole("checkbox", { name: "Python" }).check();
      await expect(
        page.getByRole("button", { name: "Finish setup" }),
      ).toBeEnabled();
    },
  },
  {
    path: "/problems",
    ready: (page) =>
      expect(page.getByRole("link", { name: "Hello World" })).toBeVisible(),
  },
  {
    path: "/profile/:player",
    prepare: withProfile,
    ready: (page) => expect(page.getByText("No languages yet.")).toBeVisible(),
  },
  {
    name: "a private profile",
    path: "/profile/:player",
    prepare: async (_token, username) => {
      const owner = await createToken();
      await createProfile(owner, { username });
      await makePrivate(owner);
    },
    ready: (page) =>
      expect(page.getByText("This profile is private.")).toBeVisible(),
  },
  {
    path: "/settings/profile",
    prepare: withProfile,
    ready: (page) =>
      expect(page.getByRole("textbox", { name: "Bio" })).toBeVisible(),
  },
  {
    path: "/settings/account",
    prepare: withProfile,
    ready: (page) =>
      expect(page.getByRole("heading", { name: "Account" })).toBeVisible(),
  },
  {
    path: "/settings/preferences",
    prepare: withProfile,
    ready: async (page) => {
      await page.getByRole("checkbox", { name: "Python" }).check();
      await page.getByRole("checkbox", { name: "Java", exact: true }).check();
      await expect(
        page.getByRole("button", { name: "Reorder Python" }),
      ).toBeVisible();
    },
  },
  {
    path: "/problems/hello-world",
    ready: (page) =>
      expect(page.getByText(/Solve this problem to see/)).toBeVisible(),
  },
  {
    name: "a problem with submissions",
    path: "/problems/hello-world",
    prepare: withSubmission,
    ready: (page) =>
      expect(page.getByText("Accepted").first()).toBeVisible({
        timeout: 15_000,
      }),
  },
  {
    name: "a profile with submissions",
    path: "/profile/:player",
    prepare: withSubmission,
    ready: async (page) => {
      await expect(
        page.getByText("1 submission in the last year"),
      ).toBeVisible();
      await page.getByRole("tab", { name: "Recent submissions" }).click();
      await expect(page.getByText("Accepted")).toBeVisible({
        timeout: 15_000,
      });
    },
  },
  {
    path: "/problems/hello-world/solve",
    ready: (page) =>
      expect(page.getByRole("tab", { name: "Code" })).toBeVisible(),
  },
  {
    name: "a submission result",
    path: "/problems/add-two-numbers/solve",
    prepare: withProfile,
    ready: async (page) => {
      await expect(page.getByRole("button", { name: "Submit" })).toBeEnabled();
      await page.getByRole("button", { name: "Submit" }).click();
      await page.mouse.move(0, 0);
      await expect(page.getByText("0 of 3 tests passed")).toBeVisible({
        timeout: 10_000,
      });
    },
  },
];

const screens = [
  { name: "desktop", width: 1280, height: 800 },
  { name: "phone", width: 360, height: 740 },
];

for (const { path, name: pageName = path, prepare, ready } of pages) {
  for (const colorScheme of ["light", "dark"] as const) {
    for (const { name, ...viewport } of screens) {
      test(
        `${pageName} is accessible in ${colorScheme} mode on ${name}`,
        { tag: "@accessibility" },
        async ({ page }) => {
          await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
          await page.setViewportSize(viewport);
          const token = await signIn(page);
          const username = uniqueName("axe");
          await prepare?.(token, username);
          await page.goto(path.replace(":player", username));
          await ready(page);
          await finishAnimations(page);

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
