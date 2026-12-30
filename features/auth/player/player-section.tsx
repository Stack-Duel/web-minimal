import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";

type PlayerSectionProps = {
  title: string;
  icon: LucideIcon;
  children: ReactNode;
};

export function PlayerSection({
  title,
  icon: Icon,
  children,
}: PlayerSectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2 className="flex items-center gap-2">
            <Icon className="size-4" />
            {title}
          </h2>
        </CardTitle>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}
