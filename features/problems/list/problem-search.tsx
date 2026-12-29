"use client";

import { Input } from "@/shared/ui/input";
import {
  selectSearchText,
  setSearchText,
  useProblemListStore,
} from "./problem-list-store";

const MAX_SEARCH_LENGTH = 100;

export function ProblemSearch() {
  const searchText = useProblemListStore(selectSearchText);

  return (
    <Input
      type="search"
      aria-label="Search problems"
      placeholder="Search by title or slug..."
      maxLength={MAX_SEARCH_LENGTH}
      value={searchText}
      onChange={(event) => setSearchText(event.target.value)}
      className="max-w-sm [&::-webkit-search-cancel-button]:appearance-none"
    />
  );
}
