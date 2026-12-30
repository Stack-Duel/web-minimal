"use client";

import { useQuery } from "@tanstack/react-query";
import { languagesQuery, myLanguagesQuery } from "@/shared/api/language-queries";
import { LoadError } from "@/shared/ui/load-error";
import { Skeleton } from "@/shared/ui/skeleton";
import { LanguageForm, type LanguageFormOptions } from "./language-form";

export function LanguageEditor(options: LanguageFormOptions) {
  const all = useQuery(languagesQuery);
  const mine = useQuery(myLanguagesQuery);

  if (all.data && mine.data) {
    return (
      <LanguageForm languages={all.data} saved={mine.data} {...options} />
    );
  }

  if (all.isError || mine.isError) {
    return (
      <LoadError
        message="Languages could not be loaded."
        onRetry={() => {
          void all.refetch();
          void mine.refetch();
        }}
      />
    );
  }

  return (
    <div role="status" aria-label="Loading languages">
      <Skeleton className="h-40 rounded-lg" />
    </div>
  );
}
