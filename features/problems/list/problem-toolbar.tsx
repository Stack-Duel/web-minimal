"use client";

import { ListFilterIcon, XIcon } from "lucide-react";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { DifficultyBadge, difficultyTiers } from "../components/difficulty-badge";
import {
  type DifficultyTier,
  removeTag,
  resetFilters,
  selectHasTier,
  selectIsFiltered,
  selectMatchAllTags,
  selectOrderBy,
  selectTags,
  selectTierCount,
  setOrderBy,
  toggleMatchAllTags,
  toggleTier,
  useProblemListStore,
} from "./problem-list-store";

const sortOptions = [
  { value: "Newest", label: "Newest" },
  { value: "Oldest", label: "Oldest" },
  { value: "TitleAscending", label: "Title A to Z" },
  { value: "TitleDescending", label: "Title Z to A" },
  { value: "DifficultyAscending", label: "Easiest first" },
  { value: "DifficultyDescending", label: "Hardest first" },
];

function TierItem({ tier }: { tier: DifficultyTier }) {
  const isSelected = useProblemListStore(selectHasTier(tier));

  return (
    <DropdownMenuCheckboxItem
      checked={isSelected}
      onCheckedChange={() => toggleTier(tier)}
      onSelect={(event) => event.preventDefault()}
    >
      <DifficultyBadge tier={tier} />
    </DropdownMenuCheckboxItem>
  );
}

function DifficultyFilter() {
  const tierCount = useProblemListStore(selectTierCount);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          <ListFilterIcon data-icon="inline-start" />
          Difficulty
          {tierCount > 0 && <Badge variant="secondary">{tierCount}</Badge>}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-44">
        {difficultyTiers.map((tier) => (
          <TierItem key={tier} tier={tier} />
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function TagFilters() {
  const tags = useProblemListStore(selectTags);
  const matchAllTags = useProblemListStore(selectMatchAllTags);

  return (
    <>
      {tags.map((tag) => (
        <Button
          key={tag}
          variant="secondary"
          aria-label={`Remove tag ${tag}`}
          onClick={() => removeTag(tag)}
        >
          {tag}
          <XIcon data-icon="inline-end" />
        </Button>
      ))}
      {tags.length > 1 && (
        <Button
          variant="outline"
          aria-pressed={matchAllTags}
          onClick={toggleMatchAllTags}
          className="aria-pressed:border-primary"
        >
          Match all tags
        </Button>
      )}
    </>
  );
}

function ResetButton() {
  const isFiltered = useProblemListStore(selectIsFiltered);

  return isFiltered ? (
    <Button variant="ghost" onClick={resetFilters}>
      Reset
    </Button>
  ) : null;
}

function SortSelect() {
  const orderBy = useProblemListStore(selectOrderBy);

  return (
    <Select value={orderBy} onValueChange={setOrderBy}>
      <SelectTrigger aria-label="Sort problems" className="ml-auto">
        <SelectValue />
      </SelectTrigger>
      <SelectContent position="popper" align="end">
        {sortOptions.map(({ value, label }) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function ProblemToolbar() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <DifficultyFilter />
      <TagFilters />
      <ResetButton />
      <SortSelect />
    </div>
  );
}
