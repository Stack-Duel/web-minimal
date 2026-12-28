import { cacheLife } from "next/cache";
import Link from "next/link";
import { links } from "@/shared/links";
import { Logo } from "./logo";
import { socialLinks } from "./social-links";

const linkClassName =
  "text-sm text-muted-foreground transition-colors hover:text-foreground";

export async function Footer() {
  "use cache";
  cacheLife("days");

  return (
    <footer className="relative w-full overflow-hidden border-t">
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] mask-[radial-gradient(ellipse_at_center,black,transparent_85%)] bg-size-[6rem_6rem]"
      />
      <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-12 sm:grid-cols-4">
        <div className="col-span-2 flex flex-col gap-3">
          <Logo className="h-8 self-start" />
          <p className="max-w-xs text-sm text-muted-foreground">
            Stack Duel is an open source competitive coding platform. Practice
            through competition.
          </p>
          <ul className="mt-1 flex items-center gap-3">
            {socialLinks.map(({ name, href, icon: Icon }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className={linkClassName}
                >
                  <Icon size={20} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold">Platform</h3>
          <ul className="flex flex-col gap-2">
            <li>
              <Link href={links.problems} className={linkClassName}>
                Problems
              </Link>
            </li>
          </ul>
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold">Account</h3>
          <ul className="flex flex-col gap-2">
            <li>
              <a href={links.logIn} className={linkClassName}>
                Login
              </a>
            </li>
            <li>
              <a href={links.signUp} className={linkClassName}>
                Sign Up
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="relative mx-auto max-w-7xl px-4 py-6 text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} Stack Duel. Practice through
        competition.
      </p>
    </footer>
  );
}
