import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Navbar } from "./navbar";

describe("Navbar", () => {
  it("opens a menu with the pages and the footer", async () => {
    const user = userEvent.setup();
    render(<Navbar actions="Log in" menuFooter="Sign up" />);
    expect(screen.getByText("Log in")).toBeInTheDocument();
    await user.click(
      screen.getByRole("button", { name: "Open navigation menu" }),
    );

    const menu = within(await screen.findByRole("dialog"));
    expect(menu.getByRole("link", { name: "Problems" })).toHaveAttribute(
      "href",
      "/problems",
    );
    expect(menu.getByText("Sign up")).toBeVisible();
  });
});
