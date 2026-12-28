import Image from "next/image";
import duelDemo from "@/public/demo/duel-demo.png";

export function DuelDemo() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-20">
      <Image
        src={duelDemo}
        alt="A live Stack Duel match: two players racing to solve the same problem, with code, tests, and scores side by side"
        sizes="(min-width: 1152px) 1120px, 100vw"
        placeholder="blur"
        className="h-auto w-full rounded-2xl border shadow-2xl"
      />
    </section>
  );
}
