import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { navigationItems, sectionNavigationItems } from "@/lib/navigation";

import { MobileMenu } from "./mobile-menu";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  const homeItem = navigationItems.find((item) => item.kind === "home");
  const linkedInItem = navigationItems.find((item) => item.kind === "external");

  return (
    <header className="border-b border-[var(--border)] bg-[var(--background)]">
      <a
        href="#main-content"
        className="absolute left-4 top-4 z-20 -translate-y-[200%] rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent-foreground)] transition-transform focus-visible:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 sm:px-10">
        {homeItem ? (
          <Link
            href={homeItem.href}
            className="whitespace-nowrap font-heading text-lg font-semibold tracking-tight text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            Devansh Garg
          </Link>
        ) : null}

        <div className="flex items-center gap-5">
          {sectionNavigationItems.length > 0 ? (
            <nav aria-label="Primary navigation" className="hidden items-center gap-5 md:flex">
              {sectionNavigationItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          ) : null}
          {linkedInItem ? (
            <a
              href={linkedInItem.href}
              target="_blank"
              rel="noreferrer"
              className="header-linkedin inline-flex items-center gap-1 text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              LinkedIn
              <ArrowUpRight aria-hidden="true" size={15} />
            </a>
          ) : null}
          <ThemeToggle />
          <MobileMenu items={sectionNavigationItems} />
        </div>
      </div>
    </header>
  );
}
