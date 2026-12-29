"use client";

import { redirect } from "next/navigation";
import { links } from "@/shared/links";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import type { MyProfile } from "../api/profile-queries";
import { MyProfileGate } from "../profile/my-profile-gate";
import { PrivacyCard } from "./privacy-card";
import { ProfileDetailsForm } from "./profile-details-form";

function renderSettings(profile: MyProfile | null) {
  if (!profile) {
    redirect(links.welcome);
  }

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardHeader>
          <CardTitle>
            <h1>Profile</h1>
          </CardTitle>
          <CardDescription>
            This is what other players see on your public profile.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ProfileDetailsForm profile={profile} />
        </CardContent>
      </Card>
      <PrivacyCard isPrivate={profile.isPrivate} />
    </div>
  );
}

export function ProfileSettings() {
  return <MyProfileGate>{renderSettings}</MyProfileGate>;
}
