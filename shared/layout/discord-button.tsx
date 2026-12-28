import { DiscordLogoIcon } from "@phosphor-icons/react/dist/ssr";
import { links } from "@/shared/links";
import { Button } from "@/shared/ui/button";

export function DiscordButton() {
  return (
    <Button asChild variant="ghost" size="icon">
      <a
        href={links.discord}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Join our Discord"
      >
        <DiscordLogoIcon className="size-4.5" />
      </a>
    </Button>
  );
}
