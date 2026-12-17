export type NavigationItem = {
  label: string;
  href: string;
  kind: "home" | "section" | "external";
};

export const navigationItems: NavigationItem[] = [
  { label: "Home", href: "/", kind: "home" },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/devansh-garg-b48b40279",
    kind: "external",
  },
];

export const sectionNavigationItems = navigationItems.filter(
  (item) => item.kind === "section",
);
