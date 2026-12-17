import { siteLinks } from "@/content/site";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[var(--border)] bg-[var(--background)] px-6 py-16 text-[var(--foreground)] sm:px-10 sm:py-20"
    >
      <div className="mx-auto w-full max-w-4xl">
        <h2
          id="contact-heading"
          className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl"
        >
          Contact
        </h2>

        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-base">
          <a
            href={`mailto:${siteLinks.email}`}
            className="font-semibold text-[var(--foreground)] underline decoration-[var(--accent)] decoration-2 underline-offset-4 transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            {siteLinks.email}
          </a>
          <a
            href={siteLinks.linkedin}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-[var(--muted)] transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            LinkedIn
          </a>
          <a
            href={siteLinks.github}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-[var(--muted)] transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
