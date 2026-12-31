import { describe, expect, it, vi } from "vitest";
import { createTabHost } from "./tab-host";

describe("createTabHost", () => {
  it("restores the scroll position when a tab moves to another pane", () => {
    const [first, second] = [
      document.createElement("div"),
      document.createElement("div"),
    ];
    const host = createTabHost();
    const scroller = document.createElement("div");
    scroller.scrollTo = vi.fn();
    host.element.append(scroller);

    const unmount = host.mount(first);
    scroller.scrollTop = 900;
    scroller.dispatchEvent(new Event("scroll"));
    unmount();
    expect(first.childElementCount).toBe(0);
    host.mount(second);

    expect(second.firstElementChild).toBe(host.element);
    expect(scroller.scrollTo).toHaveBeenCalledWith({
      top: 900,
      left: 0,
      behavior: "instant",
    });
  });

  it("can be focused, so the keyboard can scroll it", () => {
    expect(createTabHost().element.tabIndex).toBe(0);
  });
});
