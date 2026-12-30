import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ModeToggle } from "./mode-toggle";
import { ThemeProvider } from "./theme-provider";

describe("ModeToggle", () => {
  it.each(["Light", "Dark"])("switches to the %s theme", async (name) => {
    const user = userEvent.setup();
    render(
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <ModeToggle />
      </ThemeProvider>,
    );
    await user.click(screen.getByRole("button", { name: "Toggle theme" }));
    await user.click(await screen.findByRole("menuitem", { name }));

    expect(document.documentElement).toHaveClass(name.toLowerCase());
    expect(localStorage.getItem("theme")).toBe(name.toLowerCase());
  });
});
