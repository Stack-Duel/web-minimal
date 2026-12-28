import { cn } from "cn";
import Image from "next/image";

export function Logo({ className }: { className?: string }) {
  return (
    <>
      <Image
        src="/logo/stack-duel-black-horizontal.svg"
        alt="Stack Duel"
        width={126}
        height={28}
        className={cn("h-7 w-auto dark:hidden", className)}
      />
      <Image
        src="/logo/stack-duel-white-horizontal.svg"
        alt="Stack Duel"
        width={126}
        height={28}
        className={cn("hidden h-7 w-auto dark:block", className)}
      />
    </>
  );
}
