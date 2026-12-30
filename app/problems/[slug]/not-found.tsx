import Link from "next/link";
import { Button } from "@/shared/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/shared/ui/empty";

export default function ProblemNotFound() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyTitle>Problem not found</EmptyTitle>
        <EmptyDescription>
          It may have been renamed or removed, or the link may be wrong.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button asChild variant="outline">
          <Link href="/problems">Browse problems</Link>
        </Button>
      </EmptyContent>
    </Empty>
  );
}
