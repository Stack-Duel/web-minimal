import type { ReactNode } from "react";
import { ApiError } from "@/shared/api/client";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/shared/ui/field";
import { Input } from "@/shared/ui/input";

export const MAX_USERNAME_LENGTH = 20;
export const USERNAME_RULES = "Use letters, numbers, hyphens and underscores.";
const USERNAME_PATTERN = "[\\p{L}\\p{Nd}_\\-]+";

export function saveErrorMessage(error: Error) {
  const status = error instanceof ApiError ? error.status : undefined;

  if (status === 409) {
    return "That username is already taken.";
  }

  if (status === 400) {
    return USERNAME_RULES;
  }

  return "Your profile could not be saved. Try again.";
}

type UsernameFieldProps = {
  description: ReactNode;
  error?: string | null;
  defaultValue?: string;
  disabled?: boolean;
  onChange: () => void;
};

export function UsernameField({
  description,
  error,
  ...input
}: UsernameFieldProps) {
  return (
    <Field data-invalid={Boolean(error)} data-disabled={input.disabled}>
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
        aria-invalid={Boolean(error)}
        aria-describedby="username-help"
        {...input}
      />
      <FieldDescription id="username-help">{description}</FieldDescription>
      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
}
