import { expect, type Page, test } from "@playwright/test";
import { createProfile, uniqueName } from "./support/profile";
import { createToken, signIn } from "./support/sign-in";
import { submitCode } from "./support/submissions";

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

test(
  "a player finds a submission on the problem and on their profile",
  { tag: "@critical" },
  async ({ page }) => {
    const code = `console.log("${uniqueName("mine")}");`;
    const username = uniqueName("historian");
    await createProfile(await signIn(page), { username });
    await page.goto("/problems/add-two-numbers/solve");
    await codeEditor(page).fill(code);
    await expect(page.getByRole("button", { name: "Submit" })).toBeEnabled();
    await page.getByRole("button", { name: "Submit" }).click();
    await expect(page.getByText("0 of 3 tests passed")).toBeVisible();

    await page.getByRole("link", { name: "View Submissions" }).click();
    await page.getByRole("radio", { name: "My submissions" }).click();
    await expect(page.getByLabel(`Code by ${username}`)).toHaveText(code);
    await expect(page.getByText("Wrong answer")).toBeVisible();

    await page.goto(`/profile/${username}`);
    await expect(page.getByText("1 submission in the last year")).toBeVisible();
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(
      page.getByRole("img", { name: /^1 submission on/ }),
    ).toBeInViewport();
    await page.getByRole("tab", { name: "Recent submissions" }).click();
    await expect(
      page.getByRole("list", { name: "Recent submissions" }),
    ).toContainText("Add Two Numbers");
  },
);

test("solving a problem unlocks other players' submissions", async ({
  page,
}) => {
  const other = uniqueName("other");
  const token = await createToken();
  await createProfile(token, { username: other });
  await submitCode(token, "hello-world", "function helloWorld() {}");
  await signInWithProfile(page);
  await page.goto("/problems/hello-world");
  await expect(page.getByText(/Solve this problem to see/)).toBeVisible();

  await page.getByRole("link", { name: "Solve" }).click();
  await codeEditor(page).fill(
    'function helloWorld() { return "Hello, World!"; }',
  );
  await expect(page.getByRole("button", { name: "Submit" })).toBeEnabled();
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(page.getByText(/^(Queued|Running|Accepted)$/)).toBeVisible();

  await page.getByRole("link", { name: "View Submissions" }).click();
  await expect(page.getByLabel(`Code by ${other}`).first()).toBeVisible({
    timeout: 15_000,
  });
});

test("the next player on a shared computer does not see earlier code", async ({
  page,
}) => {
  const code = `console.log("${uniqueName("secret")}");`;
  const savedCode = () =>
    page.evaluate(() => JSON.stringify({ ...localStorage }));
  await signIn(page);
  await page.goto("/problems/hello-world/solve");
  await codeEditor(page).fill(code);
  await page.reload();
  await expect(codeEditor(page)).toHaveText(code);

  await signIn(page);
  await page.reload();

  await expect(codeEditor(page)).toHaveText(/function helloWorld/);
  expect(await savedCode()).not.toContain("secret");
});
