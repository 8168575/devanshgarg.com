import { projects, type Project, type ProjectStatus } from "@/content/projects";

const statusStyles: Record<ProjectStatus, string> = {
  Completed:
    "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-foreground)]",
  "In development":
    "border-[var(--accent)] bg-[var(--surface)] text-[var(--accent)]",
  Planned: "border-[var(--border)] bg-transparent text-[var(--muted)]",
};

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="rounded-2xl border border-[var(--accent)] bg-[var(--surface)] p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <h3 className="font-heading text-2xl font-semibold text-[var(--foreground)] sm:text-3xl">
          {project.name}
        </h3>
        <span
          className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles[project.status]}`}
        >
          {project.status}
        </span>
      </div>

      {project.description ? (
        <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--muted)]">
          {project.description}
        </p>
      ) : null}

      {project.technologies ? (
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
          {project.technologies.map((technology) => (
            <li
              key={technology}
              className="rounded-full border border-[var(--border)] bg-[var(--background)] px-3 py-1 text-xs font-medium text-[var(--muted)]"
            >
              {technology}
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}

export function Projects() {
  const currentProjects = projects.filter(
    (project) => project.status !== "Planned",
  );
  const plannedProjects = projects.filter(
    (project) => project.status === "Planned",
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-[var(--border)] bg-[var(--background)] px-6 py-16 text-[var(--foreground)] sm:px-10 sm:py-20"
    >
      <div className="mx-auto w-full max-w-4xl">
        <h2
          id="projects-heading"
          className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl"
        >
          Projects
        </h2>

        <div className="mt-8 space-y-6">
          {currentProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-14 border-t border-[var(--border)] pt-8">
          <h3 className="font-heading text-2xl font-semibold text-[var(--foreground)]">
            Planned
          </h3>
          <ul className="mt-5 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {plannedProjects.map((project) => (
              <li
                key={project.id}
                className="py-4 text-base text-[var(--muted)] sm:text-lg"
              >
                {project.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
