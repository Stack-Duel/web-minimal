"use client";

import { LoadError } from "@/shared/ui/load-error";

export default function ProblemError({ retry }: { retry: () => void }) {
  return (
    <main className="p-4">
      <LoadError
        message="This problem could not be loaded."
        onRetry={retry}
      />
    </main>
  );
}
