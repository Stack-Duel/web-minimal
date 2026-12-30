import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProblemSubmissions } from "@/features/submissions/list/problem-submissions";
import { renderApp } from "../support/render-app";
import { signIn } from "../support/session";

describe("ProblemSubmissions", () => {
  it("shows submissions and filters when signed in", async () => {
    signIn();
    const { user } = renderApp(<ProblemSubmissions slug="two-sum" />);

    expect(await screen.findByText("No submissions yet.")).toBeVisible();
    await user.click(screen.getByRole("radio", { name: "My submissions" }));
    expect(screen.getByRole("radio", { name: "My submissions" })).toBeChecked();
  });

  it("shows nothing when signed out", () => {
    renderApp(<ProblemSubmissions slug="two-sum" />);

    expect(screen.queryByText("Submissions")).not.toBeInTheDocument();
  });
});
