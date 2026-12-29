"use client";

import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { Button } from "@/shared/ui/button";
import { FieldGroup } from "@/shared/ui/field";
import { saveProfileMutation } from "../api/profile-queries";
import {
  MAX_USERNAME_LENGTH,
  saveErrorMessage,
  USERNAME_RULES,
  UsernameField,
} from "./username-field";

export function ProfileForm() {
  const { mutate, error, isPending, reset } = useMutation(saveProfileMutation);
  const [isInvalid, setIsInvalid] = useState(false);
  const message = isInvalid ? USERNAME_RULES : error && saveErrorMessage(error);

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
        mutate({ username: String(form.get("username")) });
      }}
    >
      <FieldGroup>
        <UsernameField
          description={`Up to ${MAX_USERNAME_LENGTH} characters. Other players will see this name.`}
          error={message}
          onChange={clearError}
        />
        <Button type="submit" size="lg" disabled={isPending}>
          {isPending ? "Saving..." : "Create profile"}
        </Button>
      </FieldGroup>
    </form>
  );
}
