import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { homeContent } from "@/content/home";
import { siteLinks } from "@/content/site";

export function Hero() {
  const { hero } = homeContent;

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="motion-fade-in bg-[var(--background)] px-6 py-14 text-[var(--foreground)] sm:px-10 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-4xl">
        <h1
          id="hero-heading"
          className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
        >
          {hero.greeting} <span className="accounting-name">{hero.name}</span>.
        </h1>
        <p className="mt-7 max-w-3xl text-xl font-medium leading-8 text-[var(--accent)] sm:text-2xl">
          {hero.positioning}
        </p>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--muted)]">
          {hero.introduction}
        </p>

        <nav aria-label="Profile links" className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
          <a
            href={siteLinks.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 border-b border-[var(--accent)] pb-1 text-sm font-semibold text-[var(--foreground)] transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            GitHub
            <ArrowUpRight aria-hidden="true" size={15} />
          </a>
          <a
            href={siteLinks.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 border-b border-[var(--accent)] pb-1 text-sm font-semibold text-[var(--foreground)] transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            LinkedIn
            <ArrowUpRight aria-hidden="true" size={15} />
          </a>
        </nav>

        <Link
          href="/#projects"
          className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-foreground)] transition-colors hover:bg-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          {hero.projectsAction}
          <ArrowRight aria-hidden="true" size={16} />
        </Link>
      </div>
    </section>
  );
}
