"use client";

import { ArrowDownIcon, ArrowUpDownIcon, ArrowUpIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/shared/ui/button";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/table";
import {
  selectOrderBy,
  setOrderBy,
  useProblemListStore,
} from "./problem-list-store";

type SortableHeadProps = {
  field: "Title" | "Difficulty";
};

function SortableHead({ field }: SortableHeadProps) {
  const ascending = `${field}Ascending`;
  const descending = `${field}Descending`;
  const orderBy = useProblemListStore(selectOrderBy);
  const isAscending = orderBy === ascending;
  const isDescending = orderBy === descending;
  const SortIcon = isAscending
    ? ArrowUpIcon
    : isDescending
      ? ArrowDownIcon
      : ArrowUpDownIcon;

  return (
    <TableHead
      aria-sort={
        isAscending ? "ascending" : isDescending ? "descending" : "none"
      }
    >
      <Button
        variant="ghost"
        className="-ml-2.5"
        onClick={() => setOrderBy(isAscending ? descending : ascending)}
      >
        {field}
        <SortIcon data-icon="inline-end" className="text-muted-foreground" />
      </Button>
    </TableHead>
  );
}

type ProblemTableFrameProps = {
  children: ReactNode;
  isUpdating?: boolean;
};

export function ProblemTableFrame({
  children,
  isUpdating = false,
}: ProblemTableFrameProps) {
  return (
    <div
      aria-busy={isUpdating}
      className="overflow-hidden rounded-md border transition-opacity aria-busy:opacity-60"
    >
      <Table>
        <TableHeader>
          <TableRow>
            <SortableHead field="Title" />
            <SortableHead field="Difficulty" />
            <TableHead>Tags</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>{children}</TableBody>
      </Table>
    </div>
  );
}
