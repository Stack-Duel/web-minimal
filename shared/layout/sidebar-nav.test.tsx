import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { SidebarProvider } from "@/shared/ui/sidebar";
import { TooltipProvider } from "@/shared/ui/tooltip";
import { SidebarNav } from "./sidebar-nav";

describe("SidebarNav", () => {
  it("shows the community links once they are opened", async () => {
    const user = userEvent.setup();
    render(
      <TooltipProvider>
        <SidebarProvider>
          <SidebarNav />
        </SidebarProvider>
      </TooltipProvider>,
    );
    expect(
      screen.queryByRole("link", { name: "Discord" }),
    ).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Community" }));

    expect(screen.getByRole("link", { name: "Discord" })).toHaveAttribute(
      "target",
      "_blank",
    );
  });
});
