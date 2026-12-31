import { ChevronRight } from "lucide-react";
import { Button } from "@/shared/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/shared/ui/collapsible";

export function ProvidedCode({ code }: { code: string }) {
  return (
    <Collapsible className="shrink-0 border-b">
      <CollapsibleTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="group w-full justify-start rounded-none text-muted-foreground"
        >
          <ChevronRight className="transition-transform group-data-[state=open]:rotate-90" />
          Provided classes
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <pre
          tabIndex={0}
          aria-label="Provided classes"
          className="max-h-60 overflow-auto bg-muted px-4 py-3 font-mono text-sm"
        >
          {code}
        </pre>
      </CollapsibleContent>
    </Collapsible>
  );
}
