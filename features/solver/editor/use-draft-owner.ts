import { useUser } from "@auth0/nextjs-auth0/client";
import { useState } from "react";
import type { DraftOwner } from "@/shared/drafts/draft-store";

export function useDraftOwner() {
  const { user, error } = useUser();
  const [owner, setOwner] = useState<DraftOwner>();
  const current = error || user === undefined ? owner : (user?.sub ?? null);

  if (current !== owner) {
    setOwner(current);
  }

  return current;
}
