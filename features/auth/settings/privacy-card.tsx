"use client";

import { useMutation } from "@tanstack/react-query";
import { Globe, Lock } from "lucide-react";
import { Button } from "@/shared/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import { FieldError } from "@/shared/ui/field";
import { saveVisibilityMutation } from "../api/profile-queries";

export function PrivacyCard({ isPrivate }: { isPrivate: boolean }) {
  const { mutate, isError, isPending } = useMutation(saveVisibilityMutation);
  const Icon = isPrivate ? Lock : Globe;

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2>Privacy</h2>
        </CardTitle>
        <CardDescription>
          Controls who can see your avatar, bio, languages, stats, games and
          submissions. Your username, banner and join date are always visible.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap items-center justify-between gap-4">
        <p className="flex items-center gap-2">
          <Icon className="size-4 shrink-0 text-muted-foreground" />
          {isPrivate ? "Your profile is private." : "Your profile is public."}
        </p>
        <Button
          variant="outline"
          disabled={isPending}
          onClick={() => mutate(!isPrivate)}
        >
          {isPrivate ? "Make public" : "Make private"}
        </Button>
        {isError && (
          <FieldError className="w-full">
            Your privacy setting could not be saved. Try again.
          </FieldError>
        )}
      </CardContent>
    </Card>
  );
}
