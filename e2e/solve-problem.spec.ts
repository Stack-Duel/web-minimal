import { expect, type Page, test } from "@playwright/test";
import { createProfile, uniqueName } from "./support/profile";
import { signIn } from "./support/sign-in";

const codeEditor = (page: Page) =>
  page.getByRole("textbox", { name: "Code editor" });

const signInWithProfile = async (page: Page) =>
  createProfile(await signIn(page), { username: uniqueName("solver") });

test(
  "a player opens a problem, writes a solution and views submissions",
  { tag: "@critical" },
  async ({ page }) => {
    await signIn(page);
    await page.goto("/problems");
    await page.getByRole("link", { name: "Hello World" }).click();
    await expect(page).toHaveURL("/problems/hello-world/solve");

    await expect(page.getByRole("definition")).toHaveText('"Hello, World!"');
    await expect(codeEditor(page)).toHaveText(/function helloWorld/);
    await codeEditor(page).fill("return 1;");
    await page.getByRole("link", { name: "View Submissions" }).click();
    await expect(page).toHaveURL("/problems/hello-world");
    await expect(
      page.getByRole("heading", { name: "Hello World" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Submissions", exact: true }),
    ).toBeVisible();
  },
);

test(
  "a player runs code and sees the result arrive",
  { tag: "@critical" },
  async ({ page }) => {
    const updates: string[] = [];
    page.on("websocket", (socket) =>
      socket.on("framereceived", ({ payload }) => {
        updates.push(String(payload));
      }),
    );
    await signInWithProfile(page);
    await page.goto("/problems/hello-world/solve");
    await codeEditor(page).fill(
      'function helloWorld() { console.log("greeting"); return "Hello, World!"; }',
    );
    await expect(page.getByRole("button", { name: "Run" })).toBeEnabled();
    await page.keyboard.press("Control+Enter");

    await expect(page.getByText("1 of 1 tests passed")).toBeVisible();
    await expect(page.getByText("greeting", { exact: true })).toBeVisible();
    expect(updates.join()).toMatch(/SubmissionChanged.*Accepted/);
  },
);

test("a player submits by keyboard and reads the result of each test", async ({
  page,
}) => {
  const code =
    'const [a, b] = require("fs").readFileSync(0, "utf8").split(" ").map(Number); console.log(a > 99 ? 0 : a + b);';
  await signInWithProfile(page);
  await page.goto("/problems/add-two-numbers/solve");
  await codeEditor(page).fill(code);
  await expect(page.getByRole("button", { name: "Submit" })).toBeEnabled();
  await page.keyboard.press("Control+k");

  await expect(page.getByText("2 of 3 tests passed")).toBeVisible();
  await expect(codeEditor(page)).toHaveText(code);
  await expect(page.getByText(/This test is hidden/)).toBeVisible();
  await page.getByRole("tab", { name: "Small numbers, passed" }).click();
  await expect(page.getByText("Your output")).toBeVisible();
});

test("a player can only change the version when there is a choice", async ({
  page,
}) => {
  const language = page.getByRole("combobox", { name: "Language" });
  const version = page.getByRole("combobox", { name: "Version" });
  await page.goto("/problems/hello-world/solve");
  await expect(language).toHaveText("JavaScript");
  await expect(version).toHaveText("22");
  await expect(version).toBeDisabled();

  await language.click();
  await page.getByRole("option", { name: "Python" }).click();
  await expect(version).toBeEnabled();
});
