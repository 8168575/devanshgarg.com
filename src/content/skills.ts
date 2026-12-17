export type SkillGroup = {
  label: string;
  items: readonly string[];
};

export const skillGroups = [
  {
    label: "Frontend",
    items: ["JavaScript", "React", "HTML", "CSS", "Tailwind CSS", "Bootstrap"],
  },
  {
    label: "Backend and data",
    items: ["Node.js", "Express", "Python", "MongoDB", "Firebase"],
  },
  {
    label: "Tools and cloud",
    items: ["Git", "GitHub", "VS Code", "Postman", "Microsoft Azure", "CI/CD"],
  },
  {
    label: "Finance — learning",
    items: [
      "Financial statement analysis",
      "Accounting fundamentals",
      "Financial ratios",
      "Valuation fundamentals",
    ],
  },
] satisfies readonly SkillGroup[];
