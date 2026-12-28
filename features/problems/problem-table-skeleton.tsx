import { Skeleton } from "@/shared/ui/skeleton";
import { TableCell, TableRow } from "@/shared/ui/table";
import { ProblemTableFrame } from "./problem-table-frame";

const titleWidths = ["w-40", "w-56", "w-32", "w-48", "w-44"];

export function ProblemTableSkeleton() {
  return (
    <div role="status" aria-label="Loading problems">
      <ProblemTableFrame>
        {titleWidths.map((width) => (
          <TableRow key={width}>
            <TableCell>
              <Skeleton className={`h-5 ${width}`} />
            </TableCell>
            <TableCell>
              <Skeleton className="h-5 w-20" />
            </TableCell>
            <TableCell>
              <Skeleton className="h-5 w-28" />
            </TableCell>
          </TableRow>
        ))}
      </ProblemTableFrame>
    </div>
  );
}
