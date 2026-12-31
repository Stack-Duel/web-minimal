import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { Schemas } from "@/shared/api/client";
import { ProblemOverview } from "./problem-overview";

const problem: Schemas["ProblemDetail"] = {
  id: "00000000-0000-4000-8000-000000000001",
  slug: "two-sum",
  title: "Two Sum",
  question: "Return the **indices** of two numbers.",
  difficulty: 200,
  difficultyTier: "Easy",
  versionNumber: 1,
  tags: ["arrays", "hashing"],
  setups: [],
};

describe("ProblemOverview", () => {
  it("shows the problem and links to its solve page", () => {
    render(
      <ProblemOverview problem={problem} />,
    );

    expect(screen.getByRole("heading", { name: "Two Sum" })).toBeVisible();
    expect(screen.getByText("Easy")).toBeVisible();
    expect(screen.getByText("indices").tagName).toBe("STRONG");
    expect(screen.getByRole("link", { name: "Solve" })).toHaveAttribute(
      "href",
      "/problems/two-sum/solve",
    );
    expect(
      screen.getAllByRole("listitem").map((item) => item.textContent),
    ).toEqual(["arrays", "hashing"]);
  });

  it("leaves the tag list out when there are no tags", () => {
    render(<ProblemOverview problem={{ ...problem, tags: [] }} />);

    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  });
});
