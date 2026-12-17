import { skillGroups } from "@/content/skills";

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-[var(--border)] bg-[var(--background)] px-6 py-16 text-[var(--foreground)] sm:px-10 sm:py-20"
    >
      <div className="mx-auto w-full max-w-4xl">
        <h2
          id="skills-heading"
          className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl"
        >
          Skills
        </h2>

        <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.label} className="border-t border-[var(--border)] pt-5">
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                {group.label}
              </h3>
              <ul className="mt-4 space-y-2 text-base text-[var(--muted)]">
                {group.items.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
