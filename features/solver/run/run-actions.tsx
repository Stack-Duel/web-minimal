import { Lock } from "lucide-react";
import { Button } from "@/shared/ui/button";

const actions = [
  { label: "Run", variant: "secondary" },
  { label: "Submit", variant: "default" },
] as const;

export function RunActions() {
  return actions.map(({ label, variant }) => (
    <Button key={label} disabled variant={variant} size="lg" className="px-4">
      <Lock />
      {label}
    </Button>
  ));
}
