"use client";

import { Settings2 } from "lucide-react";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import {
  type IndentStyle,
  selectIndentStyle,
  selectTabSize,
  setIndentStyle,
  setTabSize,
  useEditorStore,
} from "./editor-store";

const tabSizes = [2, 4, 8];

export function EditorSettings() {
  const indentStyle = useEditorStore(selectIndentStyle);
  const tabSize = useEditorStore(selectTabSize);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-sm" aria-label="Editor settings">
          <Settings2 />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuLabel>Indent using</DropdownMenuLabel>
        <DropdownMenuRadioGroup
          value={indentStyle}
          onValueChange={(value) => setIndentStyle(value as IndentStyle)}
        >
          <DropdownMenuRadioItem value="spaces">Spaces</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="tabs">Tabs</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuLabel>Tab size</DropdownMenuLabel>
        <DropdownMenuRadioGroup
          value={String(tabSize)}
          onValueChange={(value) => setTabSize(Number(value))}
        >
          {tabSizes.map((size) => (
            <DropdownMenuRadioItem key={size} value={String(size)}>
              {size}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
