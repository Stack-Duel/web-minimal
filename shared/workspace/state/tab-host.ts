type ScrollPosition = {
  element: Element;
  top: number;
  left: number;
};

function readScroll(host: HTMLElement): ScrollPosition[] {
  return [host, ...host.querySelectorAll("*")]
    .filter(({ scrollTop, scrollLeft }) => scrollTop > 0 || scrollLeft > 0)
    .map((element) => ({
      element,
      top: element.scrollTop,
      left: element.scrollLeft,
    }));
}

export type TabHost = ReturnType<typeof createTabHost>;

export function createTabHost() {
  const element = document.createElement("div");
  let scroll: ScrollPosition[] = [];
  element.className = "h-full overflow-auto";

  return {
    element,
    mount(parent: HTMLElement) {
      parent.append(element);

      for (const { element: scrolled, top, left } of scroll) {
        scrolled.scrollTo({ top, left, behavior: "instant" });
      }

      return () => {
        scroll = readScroll(element);

        if (element.parentElement === parent) {
          element.remove();
        }
      };
    },
  };
}
