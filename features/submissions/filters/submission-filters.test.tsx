import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { useSubmissionFilterStore } from "./submission-filter-store";
import { SubmissionFilters } from "./submission-filters";

describe("SubmissionFilters", () => {
  beforeEach(() => {
    useSubmissionFilterStore.setState(
      useSubmissionFilterStore.getInitialState(),
      true,
    );
  });

  it("starts with everyone's newest submissions", () => {
    render(<SubmissionFilters />);

    expect(screen.getByRole("radio", { name: "Everyone" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "Newest" })).toBeChecked();
  });

  it("changes the owner and the order separately", async () => {
    const user = userEvent.setup();
    render(<SubmissionFilters />);
    await user.click(screen.getByRole("radio", { name: "My submissions" }));
    await user.click(screen.getByRole("radio", { name: "Oldest" }));

    expect(useSubmissionFilterStore.getState()).toEqual({
      owner: "me",
      order: "oldest",
    });
  });
});
