"use client";

import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { formatDate } from "@/shared/lib/format-date";
import { Button } from "@/shared/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/shared/ui/field";
import { Textarea } from "@/shared/ui/textarea";
import { toast } from "@/shared/ui/toast";
import { type MyProfile, saveProfileMutation } from "../api/profile-queries";
import {
  saveErrorMessage,
  USERNAME_RULES,
  UsernameField,
} from "../profile/username-field";

const MAX_BIO_LENGTH = 500;

export function ProfileDetailsForm({ profile }: { profile: MyProfile }) {
  const { mutate, error, isPending, reset } = useMutation(saveProfileMutation);
  const [isInvalid, setIsInvalid] = useState(false);
  const [openedAt] = useState(() => Date.now());
  const { username, imageUrl, usernameChangeableAt } = profile;
  const lockedUntil =
    usernameChangeableAt && Date.parse(usernameChangeableAt) > openedAt
      ? usernameChangeableAt
      : null;

  function clearError() {
    setIsInvalid(false);

    if (error) {
      reset();
    }
  }

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();

        if (!event.currentTarget.checkValidity()) {
          setIsInvalid(true);
          return;
        }

        const form = new FormData(event.currentTarget);
        mutate(
          {
            username: String(form.get("username") ?? username),
            bio: String(form.get("bio")).trim() || null,
            imageUrl,
          },
          {
            onSuccess: () =>
              toast.add({ type: "success", title: "Profile saved" }),
          },
        );
      }}
    >
      <FieldGroup>
        <UsernameField
          defaultValue={username}
          disabled={Boolean(lockedUntil)}
          description={
            lockedUntil
              ? `You can change your username again on ${formatDate(lockedUntil)}.`
              : "You can change your username once every 30 days."
          }
          error={isInvalid ? USERNAME_RULES : error && saveErrorMessage(error)}
          onChange={clearError}
        />
        <Field>
          <FieldLabel htmlFor="bio">Bio</FieldLabel>
          <Textarea
            id="bio"
            name="bio"
            rows={4}
            maxLength={MAX_BIO_LENGTH}
            defaultValue={profile.bio ?? ""}
            placeholder="Tell other players a bit about yourself"
            aria-describedby="bio-help"
          />
          <FieldDescription id="bio-help">
            Up to {MAX_BIO_LENGTH} characters. Shown on your public profile.
          </FieldDescription>
        </Field>
        <Button type="submit" className="self-start" disabled={isPending}>
          {isPending ? "Saving..." : "Save changes"}
        </Button>
      </FieldGroup>
    </form>
  );
}
