"use client";

import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { ApiError } from "@/shared/api/client";
import { Button } from "@/shared/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/shared/ui/field";
import { Input } from "@/shared/ui/input";
import { createProfileMutation } from "../api/profile-queries";

const MAX_USERNAME_LENGTH = 20;
const USERNAME_PATTERN = "[\\p{L}\\p{Nd}_\\-]+";
const USERNAME_RULES = "Use letters, numbers, hyphens and underscores.";

function errorMessage(error: Error) {
  const status = error instanceof ApiError ? error.status : undefined;

  if (status === 409) {
    return "That username is already taken.";
  }

  if (status === 400) {
    return USERNAME_RULES;
  }

  return "Your profile could not be saved. Try again.";
}

export function ProfileForm() {
  const { mutate, error, isPending, reset } = useMutation(
    createProfileMutation,
  );

  const [isInvalid, setIsInvalid] = useState(false);
  const message = isInvalid ? USERNAME_RULES : error && errorMessage(error);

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
        mutate(String(form.get("username")));
      }}
    >
      <FieldGroup>
        <Field data-invalid={Boolean(message)}>
          <FieldLabel htmlFor="username">Username</FieldLabel>
          <Input
            id="username"
            name="username"
            required
            maxLength={MAX_USERNAME_LENGTH}
            pattern={USERNAME_PATTERN}
            placeholder="Enter your username"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            aria-invalid={Boolean(message)}
            aria-describedby="username-help"
            onChange={clearError}
          />
          <FieldDescription id="username-help">
            Up to {MAX_USERNAME_LENGTH} characters. Other players will see this
            name.
          </FieldDescription>
          {message && <FieldError>{message}</FieldError>}
        </Field>
        <Button type="submit" size="lg" disabled={isPending}>
          {isPending ? "Saving..." : "Create profile"}
        </Button>
      </FieldGroup>
    </form>
  );
}
