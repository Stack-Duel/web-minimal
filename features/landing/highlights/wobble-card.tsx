"use client";

import { cn } from "cn";
import type { MouseEvent, ReactNode } from "react";

function followPointer({
  clientX,
  clientY,
  currentTarget,
}: MouseEvent<HTMLElement>) {
  const { left, top, width, height } = currentTarget.getBoundingClientRect();
  const x = (clientX - left - width / 2) / 20;
  const y = (clientY - top - height / 2) / 20;
  currentTarget.style.setProperty("--wobble-x", `${x}px`);
  currentTarget.style.setProperty("--wobble-y", `${y}px`);
}

function settle({ currentTarget }: MouseEvent<HTMLElement>) {
  currentTarget.style.removeProperty("--wobble-x");
  currentTarget.style.removeProperty("--wobble-y");
}

type WobbleCardProps = {
  children: ReactNode;
  className?: string;
};

export function WobbleCard({ children, className }: WobbleCardProps) {
  return (
    <article
      onMouseMove={followPointer}
      onMouseLeave={settle}
      className={cn(
        "group/wobble relative w-full translate-x-(--wobble-x) translate-y-(--wobble-y) overflow-hidden rounded-2xl transition-[translate] duration-100 ease-out [--wobble-x:0px] [--wobble-y:0px] motion-reduce:translate-none",
        className,
      )}
    >
      <div className="relative h-full overflow-hidden bg-[radial-gradient(88%_100%_at_top,rgba(255,255,255,0.5),rgba(255,255,255,0))] shadow-[0_10px_32px_rgba(34,42,53,0.12),0_1px_1px_rgba(0,0,0,0.05),0_0_0_1px_rgba(34,42,53,0.05),0_4px_6px_rgba(34,42,53,0.08),0_24px_108px_rgba(47,48,55,0.1)] sm:rounded-2xl">
        <div className="h-full translate-x-[calc(var(--wobble-x)*-1)] translate-y-[calc(var(--wobble-y)*-1)] px-4 py-20 transition-[translate,scale] duration-100 ease-out group-hover/wobble:scale-[1.03] motion-reduce:scale-none motion-reduce:translate-none sm:px-10">
          {children}
        </div>
      </div>
    </article>
  );
}
