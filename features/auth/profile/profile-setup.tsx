"use client";

import { redirect } from "next/navigation";
import type { ReactNode } from "react";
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
import { MyProfileGate } from "./my-profile-gate";
import { ProfileForm } from "./profile-form";

type SetupStepProps = {
  title: string;
  description: string;
  children: ReactNode;
};

function SetupStep({ title, description, children }: SetupStepProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h1>{title}</h1>
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

function renderStep(profile: MyProfile | null) {
  if (!profile) {
    return (
      <SetupStep
        title="Choose your username"
        description="Step 1 of 2. You can change it later in settings."
      >
        <ProfileForm />
      </SetupStep>
    );
  }

  if (!profile.isSetupComplete) {
    return (
      <SetupStep
        title="Which languages do you know?"
        description="Step 2 of 2. You can change these later in settings."
      >
        <LanguageEditor submitLabel="Finish setup" canSkip />
      </SetupStep>
    );
  }

  redirect(links.afterLogin);
}

export function ProfileSetup() {
  return <MyProfileGate>{renderStep}</MyProfileGate>;
}
