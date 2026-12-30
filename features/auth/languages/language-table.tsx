import type { Schemas } from "@/shared/api/client";
import { Checkbox } from "@/shared/ui/checkbox";
import { Label } from "@/shared/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/table";

type LanguageTableProps = {
  languages: Schemas["LanguageSummary"][];
  chosen: string[];
  onChange: (slugs: string[]) => void;
};

export function LanguageTable({
  languages,
  chosen,
  onChange,
}: LanguageTableProps) {
  const missing = languages
    .map(({ slug }) => slug)
    .filter((slug) => !chosen.includes(slug));
  const hasAll = missing.length === 0;

  function toggle(slug: string, isChosen: boolean) {
    onChange(
      isChosen
        ? [...chosen, slug]
        : chosen.filter((candidate) => candidate !== slug),
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-10 pl-3">
              <Checkbox
                aria-label="Select all languages"
                checked={hasAll || (chosen.length > 0 && "indeterminate")}
                onCheckedChange={() =>
                  onChange(hasAll ? [] : [...chosen, ...missing])
                }
              />
            </TableHead>
            <TableHead>Language</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {languages.map(({ slug, name }) => (
            <TableRow key={slug}>
              <TableCell className="pl-3">
                <Checkbox
                  id={`language-${slug}`}
                  checked={chosen.includes(slug)}
                  onCheckedChange={(checked) => toggle(slug, checked === true)}
                />
              </TableCell>
              <TableCell className="p-0">
                <Label
                  htmlFor={`language-${slug}`}
                  className="px-2 py-2.5 font-normal"
                >
                  {name}
                </Label>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
