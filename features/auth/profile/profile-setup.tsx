"use client";

import { useUser } from "@auth0/nextjs-auth0/client";
import { useQuery } from "@tanstack/react-query";
import { redirect } from "next/navigation";
import { links } from "@/shared/links";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import { LoadError } from "@/shared/ui/load-error";
import { Skeleton } from "@/shared/ui/skeleton";
import { JoinCard } from "../components/join-card";
import { ProfileForm } from "./profile-form";
import { myProfileQuery } from "../api/profile-queries";

export function ProfileSetup() {
  const { user, isLoading } = useUser();
  const {
    data: profile,
    isError,
    refetch,
  } = useQuery({ ...myProfileQuery, enabled: Boolean(user) });

  if (!isLoading && !user) {
    return <JoinCard />;
  }

  if (isError) {
    return (
      <LoadError
        message="Your profile could not be loaded."
        onRetry={() => refetch()}
      />
    );
  }

  if (profile === undefined) {
    return (
      <div role="status" aria-label="Loading your profile">
        <Skeleton className="h-64 rounded-xl" />
      </div>
    );
  }

  if (profile) {
    redirect(links.afterLogin);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h1>Choose your username</h1>
        </CardTitle>
        <CardDescription>
          One last step to finish setting up your account.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ProfileForm />
      </CardContent>
    </Card>
  );
}
