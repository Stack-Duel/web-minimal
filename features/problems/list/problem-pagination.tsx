"use client";

import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
} from "lucide-react";
import { Button } from "@/shared/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import {
  goToPage,
  selectPageSize,
  setPageSize,
  useProblemListStore,
} from "./problem-list-store";

const pageSizes = [10, 20, 30, 40, 50];

function PageSizeSelect() {
  const pageSize = useProblemListStore(selectPageSize);

  return (
    <div className="flex items-center gap-2 text-sm font-medium">
      <span id="page-size-label" className="sr-only sm:not-sr-only">
        Rows per page
      </span>
      <Select
        value={String(pageSize)}
        onValueChange={(value) => setPageSize(Number(value))}
      >
        <SelectTrigger aria-labelledby="page-size-label">
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="popper" align="start">
          {pageSizes.map((size) => (
            <SelectItem key={size} value={String(size)}>
              {size}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

type ProblemPaginationProps = {
  page: number;
  totalPages: number;
  isUpdating: boolean;
};

export function ProblemPagination({
  page,
  totalPages,
  isUpdating,
}: ProblemPaginationProps) {
  const lastPage = Math.max(1, totalPages);
  const isFirst = isUpdating || page <= 1;
  const isLast = isUpdating || page >= lastPage;

  return (
    <div className="flex items-center justify-between gap-3">
      <PageSizeSelect />
      <div className="flex items-center gap-3 sm:gap-6">
        <span className="text-sm font-medium">
          Page {page} of {lastPage}
        </span>
        <div className="flex items-center gap-1 sm:gap-2">
          <Button
            variant="outline"
            size="icon"
            aria-label="Go to first page"
            className="hidden md:inline-flex"
            disabled={isFirst}
            onClick={() => goToPage(1)}
          >
            <ChevronsLeftIcon />
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label="Go to previous page"
            disabled={isFirst}
            onClick={() => goToPage(page - 1)}
          >
            <ChevronLeftIcon />
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label="Go to next page"
            disabled={isLast}
            onClick={() => goToPage(page + 1)}
          >
            <ChevronRightIcon />
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label="Go to last page"
            className="hidden md:inline-flex"
            disabled={isLast}
            onClick={() => goToPage(lastPage)}
          >
            <ChevronsRightIcon />
          </Button>
        </div>
      </div>
    </div>
  );
}
