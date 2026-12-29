import { Fragment, type ReactNode } from "react";
import { Kbd } from "@/shared/ui/kbd";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/shared/ui/tooltip";

type ShortcutTooltipProps = {
  keys: string[];
  children: ReactNode;
};

export function ShortcutTooltip({ keys, children }: ShortcutTooltipProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className="inline-flex">{children}</span>
      </TooltipTrigger>
      <TooltipContent sideOffset={6}>
        {keys.map((key, index) => (
          <Fragment key={key}>
            {index > 0 && <span>+</span>}
            <Kbd>{key}</Kbd>
          </Fragment>
        ))}
      </TooltipContent>
    </Tooltip>
  );
}
