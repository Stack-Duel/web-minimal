"use client";

import { type PointerEvent, useCallback, useState } from "react";

const CELL_SIZE = 56;

export function BackgroundRipple() {
  const [{ rows, columns }, setGrid] = useState({ rows: 0, columns: 0 });

  const measure = useCallback((element: HTMLDivElement) => {
    const observer = new ResizeObserver(() => {
      const next = {
        rows: Math.ceil(element.clientHeight / CELL_SIZE) + 1,
        columns: Math.ceil(element.clientWidth / CELL_SIZE) + 1,
      };
      setGrid((grid) =>
        grid.rows === next.rows && grid.columns === next.columns ? grid : next,
      );
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const startRipple = (event: PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const cells = Array.from(event.currentTarget.children);
    const origin = cells.indexOf(event.target as Element);
    if (origin === -1) {
      return;
    }

    const originRow = Math.floor(origin / columns);
    const originColumn = origin % columns;

    cells.forEach((cell, index) => {
      const distance = Math.hypot(
        originRow - Math.floor(index / columns),
        originColumn - (index % columns),
      );
      cell.animate(
        { opacity: [0.4, 0.8, 0.4] },
        {
          delay: distance * 55,
          duration: 200 + distance * 80,
          easing: "ease-out",
        },
      );
    });
  };

  return (
    <div ref={measure} aria-hidden className="absolute inset-0 overflow-hidden">
      <div
        className="grid"
        style={{
          gridTemplateColumns: `repeat(${columns}, ${CELL_SIZE}px)`,
          gridAutoRows: CELL_SIZE,
        }}
        onPointerDown={startRipple}
      >
        {Array.from({ length: rows * columns }, (_, index) => (
          <div
            key={index}
            className="border-[0.5px] border-neutral-300 bg-neutral-100 opacity-40 transition-opacity duration-150 hover:opacity-80 dark:border-neutral-700 dark:bg-neutral-900 dark:shadow-[inset_0_0_40px_1px_var(--color-neutral-800)]"
          />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-b from-transparent to-background" />
    </div>
  );
}
