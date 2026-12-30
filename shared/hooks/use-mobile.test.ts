import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useIsMobile } from "./use-mobile";

describe("useIsMobile", () => {
  afterEach(() => vi.restoreAllMocks());

  it("follows the screen width until it is unmounted", () => {
    const query = Object.assign(new EventTarget(), { matches: false });
    vi.spyOn(window, "matchMedia").mockReturnValue(
      query as unknown as MediaQueryList,
    );
    const stopListening = vi.spyOn(query, "removeEventListener");
    const { result, unmount } = renderHook(() => useIsMobile());
    expect(result.current).toBe(false);

    act(() => {
      query.matches = true;
      query.dispatchEvent(new Event("change"));
    });
    expect(result.current).toBe(true);

    unmount();
    expect(stopListening).toHaveBeenCalledOnce();
  });
});
