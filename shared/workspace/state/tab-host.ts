export type TabHost = ReturnType<typeof createTabHost>;

export function createTabHost() {
  const element = document.createElement("div");
  const positions = new Map<Element, { top: number; left: number }>();
  element.className =
    "h-full overflow-auto outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset";
  element.tabIndex = 0;
  element.addEventListener(
    "scroll",
    ({ target }) => {
      if (target instanceof Element) {
        positions.set(target, {
          top: target.scrollTop,
          left: target.scrollLeft,
        });
      }
    },
    { capture: true, passive: true },
  );

  return {
    element,
    mount(parent: HTMLElement) {
      parent.append(element);

      for (const [scrolled, position] of positions) {
        scrolled.scrollTo({ ...position, behavior: "instant" });
      }

      return () => {
        if (element.parentElement === parent) {
          element.remove();
        }
      };
    },
  };
}
