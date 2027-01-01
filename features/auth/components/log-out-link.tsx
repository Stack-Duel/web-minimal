import type { ComponentProps } from "react";
import { clearDrafts } from "@/shared/drafts/draft-store";
import { links } from "@/shared/links";

export function LogOutLink({
  onClick,
  ...props
}: Omit<ComponentProps<"a">, "href">) {
  return (
    <a
      {...props}
      href={links.logOut}
      onClick={(event) => {
        clearDrafts();
        onClick?.(event);
      }}
    />
  );
}
