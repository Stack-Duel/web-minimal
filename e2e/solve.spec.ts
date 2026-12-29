import { expect, type Locator, type Page, test } from "@playwright/test";
import { signIn } from "./support/sign-in";

const tab = (page: Page, name: string) => page.getByRole("tab", { name });
const editor = (page: Page) => page.getByRole("textbox", { name: "Code editor" });
const paneCount = (page: Page) => page.getByRole("tablist").count();

async function centerOf(locator: Locator) {
  const box = await locator.boundingBox();

  if (!box) {
    throw new Error("The element is not visible.");
  }

  return { ...box, midX: box.x + box.width / 2, midY: box.y + box.height / 2 };
}

async function drag(page: Page, from: Locator, x: number, y: number) {
  const start = await centerOf(from);
  await page.mouse.move(start.midX, start.midY);
  await page.mouse.down();
  await page.mouse.move(start.midX + 10, start.midY, { steps: 3 });
  await page.mouse.move(x, y, { steps: 10 });
  await page.mouse.up();
}

test.describe("desktop", () => {
  test.beforeEach(async ({ page }) => {
    await signIn(page);
    await page.goto("/problems/two-sum/solve");
    await expect(editor(page)).toBeVisible();
  });

  test("moves a tab into another pane and remembers it", async ({ page }) => {
    const target = await centerOf(tab(page, "Description"));
    await drag(page, tab(page, "Tests"), target.midX, target.midY);

    const problemPane = page
      .getByRole("tablist")
      .filter({ has: tab(page, "Description") });
    await expect(problemPane.getByRole("tab")).toHaveText(["Tests", "Description"]);

    await page.reload();
    await expect(problemPane.getByRole("tab")).toHaveText(["Tests", "Description"]);
  });

  test("splits a pane when a tab is dropped on its edge", async ({ page }) => {
    const pane = await centerOf(page.getByRole("tabpanel", { name: "Code" }));
    await drag(
      page,
      tab(page, "Submission"),
      pane.midX,
      pane.y + pane.height - 40,
    );

    await expect.poll(() => paneCount(page)).toBe(4);
    const code = await centerOf(tab(page, "Code"));
    const result = await centerOf(tab(page, "Submission"));
    expect(result.y).toBeGreaterThan(code.y);
    expect(Math.abs(result.x - code.x)).toBeLessThan(5);
  });

  test("keeps the editor's undo history when its tab moves", async ({
    page,
  }) => {
    await editor(page).click();
    await page.keyboard.type("first");
    const target = await centerOf(tab(page, "Description"));
    await drag(page, tab(page, "Code"), target.midX, target.midY);

    await expect.poll(() => paneCount(page)).toBe(2);
    await expect(editor(page)).toHaveText("first");
    await editor(page).click();
    await page.keyboard.press("Control+z");
    await expect(editor(page)).toHaveText("");
  });

  test("keeps the editor's scroll position when panes change", async ({
    page,
  }) => {
    const scroller = page.locator(".cm-scroller");
    await editor(page).click();
    await page.keyboard.insertText("line\n".repeat(150));
    await scroller.evaluate((element) => element.scrollTo({ top: 900 }));

    await page
      .getByRole("button", { name: "Layout options for Tests" })
      .click();
    await page.getByRole("menuitem", { name: "Split right" }).click();
    await expect.poll(() => paneCount(page)).toBe(4);
    await expect
      .poll(() => scroller.evaluate((element) => element.scrollTop))
      .toBeGreaterThan(850);
  });

  test("resizes in both directions from where dividers meet", async ({
    page,
  }) => {
    const code = page.getByRole("tabpanel", { name: "Code" });
    const description = page.getByRole("tabpanel", { name: "Description" });
    const codeBefore = await centerOf(code);
    const descriptionBefore = await centerOf(description);
    const x = descriptionBefore.x - 4;
    const y = descriptionBefore.y + descriptionBefore.height + 4;

    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x - 80, y - 60, { steps: 6 });
    await page.mouse.up();

    const codeAfter = await centerOf(code);
    const descriptionAfter = await centerOf(description);
    expect(codeAfter.width).toBeLessThan(codeBefore.width - 60);
    expect(descriptionAfter.height).toBeLessThan(descriptionBefore.height - 40);
  });

  test("resets the layout", async ({ page }) => {
    await page
      .getByRole("button", { name: "Layout options for Tests" })
      .click();
    await page.getByRole("menuitem", { name: "Split right" }).click();
    await expect.poll(() => paneCount(page)).toBe(4);

    await page.getByRole("button", { name: "Layout options for Code" }).click();
    await page.getByRole("menuitem", { name: "Reset layout" }).click();
    await expect.poll(() => paneCount(page)).toBe(3);
  });

  test("saves code and opens the submission on submit", async ({ page }) => {
    await editor(page).click();
    await page.keyboard.type("return 1;");
    await page.keyboard.press("Control+Enter");

    await expect(tab(page, "Submission")).toHaveAttribute("aria-selected", "true");
    await expect(
      page.getByText("Your code is saved in this browser."),
    ).toBeVisible();
    await page.reload();
    await expect(editor(page)).toHaveText("return 1;");
  });
});

test("asks signed-out people to log in before running", async ({ page }) => {
  await page.goto("/problems/two-sum/solve");

  await expect(
    page.getByRole("link", { name: "Log in to run" }),
  ).toHaveAttribute(
    "href",
    "/auth/login?returnTo=%2Fproblems%2Ftwo-sum%2Fsolve",
  );
});

test("shows one row of tabs on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await signIn(page);
  await page.goto("/problems/two-sum/solve");

  await expect(page.getByRole("tablist")).toHaveCount(1);
  await expect(page.getByRole("tab")).toHaveText([
    "Problem",
    "Code",
    "Tests",
    "Submission",
  ]);
  await expect(tab(page, "Problem")).toHaveAttribute("aria-selected", "true");
  await tab(page, "Code").click();
  await expect(editor(page)).toBeVisible();
  await page.getByRole("button", { name: "Run" }).click();
  await expect(tab(page, "Submission")).toHaveAttribute("aria-selected", "true");
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBe(360);
});
