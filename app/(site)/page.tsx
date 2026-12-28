import { CallToAction } from "@/features/landing/call-to-action";
import { DuelDemo } from "@/features/landing/duel-demo";
import { Faq } from "@/features/landing/faq";
import { Features } from "@/features/landing/features";
import { Hero } from "@/features/landing/hero";

export default function HomePage() {
  return (
    <main className="flex-1">
      <Hero />
      <DuelDemo />
      <Features />
      <Faq />
      <CallToAction />
    </main>
  );
}
