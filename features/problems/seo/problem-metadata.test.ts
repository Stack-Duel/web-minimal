import { expect, it } from "vitest";
import { problemDescription } from "./problem-metadata";

const problem = { title: "Two Sum", difficultyTier: "Easy" } as const;

it("lists up to three topics", () => {
  const tags = ["arrays", "hashing", "maths", "sorting"];

  expect(problemDescription({ ...problem, tags })).toMatch(
    /Topics: arrays, hashing, maths\.$/,
  );
});

it("leaves topics out when there are none or they do not fit", () => {
  expect(problemDescription({ ...problem, tags: [] })).not.toContain("Topics");
  expect(
    problemDescription({ ...problem, tags: ["a".repeat(100)] }),
  ).not.toContain("Topics");
});
