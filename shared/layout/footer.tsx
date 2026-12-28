import { links } from "@/shared/links";
import { Logo } from "./logo";

const socialLinks = [
  { name: "Discord", href: links.discord },
  { name: "GitHub", href: links.github },
  { name: "LinkedIn", href: links.linkedin },
];

export function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3">
          <Logo />
          <p className="text-sm text-muted-foreground">
            An open source competitive coding platform.
          </p>
        </div>
        <ul className="flex gap-6 text-sm text-muted-foreground">
          {socialLinks.map(({ name, href }) => (
            <li key={name}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-foreground"
              >
                {name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
