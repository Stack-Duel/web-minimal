import { expect, test } from "@playwright/test";
import { chooseLanguages, createProfile, uniqueName } from "./support/profile";
import { signIn } from "./support/sign-in";

const widths = [320, 390, 768, 820, 1024, 1280];

const paths = [
  "/profile/:player",
  "/settings/profile",
  "/settings/preferences",
  "/problems",
  "/problems/hello-world",
  "/problems/hello-world/solve",
];

for (const path of paths) {
  test(`${path} does not scroll sideways`, async ({ page }) => {
    const username = uniqueName("wide-player");
    const token = await signIn(page);
    await createProfile(token, { username, bio: "x".repeat(400) });
    await chooseLanguages(token, ["python", "java", "javascript"]);
    await page.goto(path.replace(":player", username));
    await expect(page.getByText(username).first()).toBeAttached();
    await page.waitForLoadState("networkidle");

    for (const width of widths) {
      await page.setViewportSize({ width, height: 800 });
      await expect
        .poll(
          () =>
            page.evaluate(() => {
              const { scrollWidth, clientWidth } = document.documentElement;
              return scrollWidth - clientWidth;
            }),
          { message: `extra width at ${width}px` },
        )
        .toBe(0);
    }
  });
}
