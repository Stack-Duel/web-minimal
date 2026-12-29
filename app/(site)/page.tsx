import type { Metadata } from "next";
import { CallToAction } from "@/features/landing/call-to-action/call-to-action";
import { DuelDemo } from "@/features/landing/duel-demo/duel-demo";
import { Faq } from "@/features/landing/faq/faq";
import { Features } from "@/features/landing/highlights/features";
import { Hero } from "@/features/landing/hero/hero";

export const metadata: Metadata = { alternates: { canonical: "/" } };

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
