import { describe, expect, it } from "vitest";
import { links } from "./links";

describe("links", () => {
  it("encodes the slug in a problem link", () => {
    expect(links.problem("two sum/1")).toBe("/problems/two%20sum%2F1");
  });

  it("links to the solve page of a problem", () => {
    expect(links.solveProblem("two-sum")).toBe("/problems/two-sum/solve");
  });
});
