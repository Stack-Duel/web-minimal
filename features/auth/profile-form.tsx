"use client";

import { useMutation } from "@tanstack/react-query";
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
import { createProfileMutation } from "./profile-queries";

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

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        mutate(String(form.get("username")));
      }}
    >
      <FieldGroup>
        <Field data-invalid={error !== null}>
          <FieldLabel htmlFor="username">Username</FieldLabel>
          <Input
            id="username"
            name="username"
            required
            maxLength={MAX_USERNAME_LENGTH}
            pattern={USERNAME_PATTERN}
            title={USERNAME_RULES}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            aria-invalid={error !== null}
            aria-describedby="username-help"
            onChange={error ? reset : undefined}
          />
          <FieldDescription id="username-help">
            {USERNAME_RULES} Other players will see this name.
          </FieldDescription>
          {error && <FieldError>{errorMessage(error)}</FieldError>}
        </Field>
        <Button type="submit" size="lg" disabled={isPending}>
          {isPending ? "Saving..." : "Create profile"}
        </Button>
      </FieldGroup>
    </form>
  );
}
