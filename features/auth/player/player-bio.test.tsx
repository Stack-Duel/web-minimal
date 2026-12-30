import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PlayerBio } from "./player-bio";

function mockTextHeight(full: number, visible: number) {
  vi.spyOn(Element.prototype, "scrollHeight", "get").mockReturnValue(full);
  vi.spyOn(Element.prototype, "clientHeight", "get").mockReturnValue(visible);
  vi.stubGlobal(
    "ResizeObserver",
    class {
      constructor(private readonly onResize: () => void) {}
      observe() {
        queueMicrotask(this.onResize);
      }
      disconnect() {}
    },
  );
}

describe("PlayerBio", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("says when there is no bio", () => {
    render(<PlayerBio bio={null} />);

    expect(screen.getByText("No bio yet.")).toBeVisible();
  });

  it("expands and collapses a bio that is cut off", async () => {
    mockTextHeight(200, 60);
    const user = userEvent.setup();
    render(<PlayerBio bio="Likes graphs" />);
    await user.click(await screen.findByRole("button", { name: "Show more" }));

    const collapse = screen.getByRole("button", { name: "Show less" });
    expect(collapse).toHaveAttribute("aria-expanded", "true");
    await user.click(collapse);
    expect(screen.getByRole("button", { name: "Show more" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });

  it("has nothing to expand when the whole bio fits", async () => {
    mockTextHeight(60, 60);
    render(<PlayerBio bio="Likes graphs" />);
    await Promise.resolve();

    expect(screen.getByText("Likes graphs")).toBeVisible();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
