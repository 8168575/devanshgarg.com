export type ProjectStatus = "Planned" | "In development" | "Completed";

export type Project = {
  id: string;
  name: string;
  status: ProjectStatus;
  description?: string;
  technologies?: readonly string[];
};

export const projects = [
  {
    id: "devanshgarg-com",
    name: "devanshgarg.com",
    status: "In development",
    description: "Personal website for software projects and financial research.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "financial-statement-diagnostic-tool",
    name: "Financial Statement Diagnostic Tool",
    status: "Planned",
  },
  {
    id: "accounting-quality-monitor",
    name: "Accounting Quality Monitor",
    status: "Planned",
  },
  {
    id: "financial-ratio-analysis-engine",
    name: "Financial Ratio Analysis Engine",
    status: "Planned",
  },
  {
    id: "valuation-models",
    name: "Valuation Models",
    status: "Planned",
  },
] satisfies readonly Project[];
