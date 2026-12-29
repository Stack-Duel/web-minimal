import type { Metadata } from "next";
import { ProfileSetup } from "@/features/auth/profile/profile-setup";

export const metadata: Metadata = {
  title: "Welcome",
  robots: { index: false },
};

export default function WelcomePage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-24">
      <ProfileSetup />
    </main>
  );
}
