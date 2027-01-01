import { expect, test, type WebSocketRoute } from "@playwright/test";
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

test(
  "a player runs code and sees the result arrive",
  { tag: "@critical" },
  async ({ page }) => {
    const token = await signIn(page);
    const sendTo = (socket: WebSocketRoute | undefined, message: object) =>
      socket?.send(`${JSON.stringify(message)}\u001e`);
    const watched: string[] = [];
    let hub: WebSocketRoute | undefined;
    await page.routeWebSocket(/\/hubs\/submissions/, (socket) => {
      hub = socket;
      socket.onMessage((frame) => {
        const message = JSON.parse(String(frame).split("\u001e")[0]);
        if (message.protocol) {
          sendTo(socket, {});
        }
        if (message.target === "Watch") {
          watched.push(...message.arguments);
          sendTo(socket, { type: 3, invocationId: message.invocationId });
        }
      });
    });
    await page.goto("/problems/two-sum/solve");
    await page.getByRole("textbox", { name: "Code editor" }).fill("return 1;");
    const reload = page.waitForResponse(/\/api\/v1\/submissions\//);
    await page.getByRole("button", { name: "Run" }).click();
    const { id } = await (await reload).json();
    await expect(page.getByText("Queued")).toBeVisible();

    const change = { submissionId: id, status: "Accepted" };
    sendTo(hub, { type: 1, target: "SubmissionChanged", arguments: [change] });

    await expect(page.getByText("1 of 1 tests passed")).toBeVisible();
    await expect(page.getByText("checking pairs")).toBeVisible();
    expect(watched).toEqual([id]);
    expect(new URL(hub?.url() ?? "").searchParams.get("access_token")).toBe(
      token,
    );
  },
);

test("a player reads the result of each test", async ({ page }) => {
  await signIn(page);
  await page.goto("/problems/two-sum/solve");
  await page.getByRole("button", { name: "Submit" }).click();
  await expect(page.getByText(/This test is hidden/)).toBeVisible({
    timeout: 10_000,
  });
  await page.getByRole("tab", { name: "Example 1, passed" }).click();

  await expect(page.getByText("checking pairs")).toBeVisible();
});
