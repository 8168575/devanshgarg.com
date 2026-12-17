import { aboutContent } from "@/content/about";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-[var(--border)] bg-[var(--background)] px-6 py-16 text-[var(--foreground)] sm:px-10 sm:py-20"
    >
      <div className="mx-auto w-full max-w-4xl">
        <h2
          id="about-heading"
          className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl"
        >
          About
        </h2>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">
          {aboutContent.introduction}
        </p>

        <div className="mt-10 grid gap-8 border-y border-[var(--border)] py-8 sm:grid-cols-3 sm:gap-6">
          {aboutContent.entries.map((entry) => (
            <div key={entry.label}>
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                {entry.label}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                {entry.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <h3 className="font-heading text-2xl font-semibold text-[var(--foreground)]">
            Areas of interest
          </h3>
          <ul className="mt-5 grid border-y border-[var(--border)] sm:grid-cols-2">
            {aboutContent.interests.map((interest) => (
              <li
                key={interest}
                className="border-b border-[var(--border)] py-4 text-base text-[var(--muted)] last:border-b-0 sm:px-4 sm:even:border-l"
              >
                {interest}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
