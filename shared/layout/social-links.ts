import {
  DiscordLogoIcon,
  GithubLogoIcon,
  LinkedinLogoIcon,
} from "@phosphor-icons/react/dist/ssr";
import { links } from "@/shared/links";

export const socialLinks = [
  { name: "Discord", href: links.discord, icon: DiscordLogoIcon },
  { name: "GitHub", href: links.github, icon: GithubLogoIcon },
  { name: "LinkedIn", href: links.linkedin, icon: LinkedinLogoIcon },
];
