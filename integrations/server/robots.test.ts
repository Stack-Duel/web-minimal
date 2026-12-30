import { describe, expect, it } from "vitest";
import robots from "@/app/robots";

describe("robots", () => {
  it("keeps private pages out of search and points to the sitemap", () => {
    expect(robots()).toMatchObject({
      rules: { allow: "/", disallow: ["/auth", "/welcome", "/settings"] },
      sitemap: "https://stackduel.test/sitemap.xml",
    });
  });
});
