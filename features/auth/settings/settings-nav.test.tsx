import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SettingsNav } from "./settings-nav";

vi.mock("next/navigation", () => ({
  usePathname: () => "/settings/account",
}));

describe("SettingsNav", () => {
  it("marks only the open page as current", () => {
    render(<SettingsNav />);

    expect(screen.getAllByRole("link")).toHaveLength(3);
    expect(screen.getByRole("link", { current: "page" })).toHaveAttribute(
      "href",
      "/settings/account",
    );
  });
});
