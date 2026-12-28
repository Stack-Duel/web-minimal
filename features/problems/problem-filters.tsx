"use client";

import { Input } from "@/shared/ui/input";
import { NativeSelect, NativeSelectOption } from "@/shared/ui/native-select";
import { Toggle } from "@/shared/ui/toggle";
import {
  type DifficultyTier,
  selectHasTier,
  selectOrderBy,
  selectSearch,
  setOrderBy,
  setSearch,
  toggleTier,
  useProblemListStore,
} from "./problem-list-store";

const SEARCH_DELAY_MS = 250;

const tiers: DifficultyTier[] = [
  "Beginner",
  "Easy",
  "Intermediate",
  "Advanced",
  "Expert",
];

const sortOptions = [
  { value: "Newest", label: "Newest" },
  { value: "Oldest", label: "Oldest" },
  { value: "TitleAscending", label: "Title A to Z" },
  { value: "TitleDescending", label: "Title Z to A" },
  { value: "DifficultyAscending", label: "Easiest first" },
  { value: "DifficultyDescending", label: "Hardest first" },
];

let searchTimer: ReturnType<typeof setTimeout> | undefined;

function searchAfterTyping(value: string) {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => setSearch(value.trim()), SEARCH_DELAY_MS);
}

function SearchInput() {
  const search = useProblemListStore(selectSearch);

  return (
    <Input
      type="search"
      aria-label="Search problems"
      placeholder="Search problems"
      defaultValue={search}
      onChange={(event) => searchAfterTyping(event.target.value)}
      className="sm:w-64"
    />
  );
}

function TierToggle({ tier }: { tier: DifficultyTier }) {
  const isSelected = useProblemListStore(selectHasTier(tier));

  return (
    <Toggle
      variant="outline"
      pressed={isSelected}
      onPressedChange={() => toggleTier(tier)}
      className="data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
    >
      {tier}
    </Toggle>
  );
}

function SortSelect() {
  const orderBy = useProblemListStore(selectOrderBy);

  return (
    <NativeSelect
      aria-label="Sort problems"
      value={orderBy}
      onChange={(event) => setOrderBy(event.target.value)}
    >
      {sortOptions.map(({ value, label }) => (
        <NativeSelectOption key={value} value={value}>
          {label}
        </NativeSelectOption>
      ))}
    </NativeSelect>
  );
}

export function ProblemFilters() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <SearchInput />
      <div className="flex flex-wrap gap-2" role="group" aria-label="Difficulty">
        {tiers.map((tier) => (
          <TierToggle key={tier} tier={tier} />
        ))}
      </div>
      <div className="sm:ml-auto">
        <SortSelect />
      </div>
    </div>
  );
}
