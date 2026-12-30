"use client";

import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import type { Schemas } from "@/shared/api/client";
import { Button } from "@/shared/ui/button";
import {
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSet,
} from "@/shared/ui/field";
import { toast } from "@/shared/ui/toast";
import { saveLanguagesMutation } from "../api/language-queries";
import { LanguageOrder } from "./language-order";
import { LanguageTable } from "./language-table";

type Language = Schemas["LanguageSummary"];

export type LanguageFormOptions = {
  submitLabel: string;
  canSkip?: boolean;
};

type LanguageFormProps = LanguageFormOptions & {
  languages: Language[];
  saved: Language[];
};

export function LanguageForm({
  languages,
  saved,
  submitLabel,
  canSkip = false,
}: LanguageFormProps) {
  const { mutate, isError, isPending } = useMutation(saveLanguagesMutation);
  const [slugs, setSlugs] = useState(() => saved.map(({ slug }) => slug));
  const chosen = slugs.flatMap(
    (slug) => languages.find((language) => language.slug === slug) ?? [],
  );

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        mutate(slugs, {
          onSuccess: () =>
            toast.add({ type: "success", title: "Languages saved" }),
        });
      }}
    >
      <FieldGroup>
        <FieldSet>
          <FieldLegend variant="label">Languages</FieldLegend>
          <FieldDescription>
            Select every language you are comfortable coding in.
          </FieldDescription>
          <LanguageTable
            languages={languages}
            chosen={chosen.map(({ slug }) => slug)}
            onChange={setSlugs}
          />
        </FieldSet>
        {chosen.length > 0 ? (
          <FieldSet>
            <FieldLegend variant="label">Your order</FieldLegend>
            <FieldDescription>
              Drag to put your best language first. The code editor starts with
              it.
            </FieldDescription>
            <LanguageOrder languages={chosen} onReorder={setSlugs} />
          </FieldSet>
        ) : (
          <FieldDescription>
            Select at least one language to set an order.
          </FieldDescription>
        )}
        {isError && (
          <FieldError>Your languages could not be saved. Try again.</FieldError>
        )}
        <div className="flex gap-2">
          <Button
            type="submit"
            disabled={isPending || (canSkip && slugs.length === 0)}
          >
            {isPending ? "Saving..." : submitLabel}
          </Button>
          {canSkip && (
            <Button
              type="button"
              variant="ghost"
              disabled={isPending}
              onClick={() => mutate([])}
            >
              Skip for now
            </Button>
          )}
        </div>
      </FieldGroup>
    </form>
  );
}
