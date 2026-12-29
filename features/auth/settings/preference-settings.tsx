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
import { LanguageEditor } from "../languages/language-editor";
import { MyProfileGate } from "../profile/my-profile-gate";

function renderPreferences(profile: MyProfile | null) {
  if (!profile) {
    redirect(links.welcome);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h1>Preferences</h1>
        </CardTitle>
        <CardDescription>
          Your languages are shown on your profile.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <LanguageEditor submitLabel="Save changes" />
      </CardContent>
    </Card>
  );
}

export function PreferenceSettings() {
  return <MyProfileGate>{renderPreferences}</MyProfileGate>;
}
