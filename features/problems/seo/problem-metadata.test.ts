import { describe, expect, it } from "vitest";
import { problemDescription } from "./problem-metadata";

const problem = { title: "Two Sum", difficultyTier: "Easy" } as const;

describe("problemDescription", () => {
  it("lists up to three topics", () => {
    const tags = ["arrays", "hashing", "maths", "sorting"];

    expect(problemDescription({ ...problem, tags })).toMatch(
      /Topics: arrays, hashing, maths\.$/,
    );
  });

  it.each([
    { reason: "there are none", tags: [] },
    { reason: "they do not fit", tags: ["a".repeat(100)] },
  ])("leaves topics out when $reason", ({ tags }) => {
    expect(problemDescription({ ...problem, tags })).not.toContain("Topics");
  });
});
