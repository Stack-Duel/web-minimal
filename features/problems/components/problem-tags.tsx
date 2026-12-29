import { Badge } from "@/shared/ui/badge";

export function ProblemTags({ tags }: { tags: string[] }) {
  return tags.length > 0 ? (
    <ul aria-label="Tags" className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <li key={tag}>
          <Badge variant="outline" className="text-muted-foreground">
            {tag}
          </Badge>
        </li>
      ))}
    </ul>
  ) : null;
}
