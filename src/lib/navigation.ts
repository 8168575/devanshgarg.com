import { siteLinks } from "@/content/site";

export type NavigationItem = {
  label: string;
  href: string;
  kind: "home" | "section" | "external";
};

export const navigationItems: NavigationItem[] = [
  { label: "Home", href: "/", kind: "home" },
  { label: "Projects", href: "/#projects", kind: "section" },
  { label: "About", href: "/#about", kind: "section" },
  { label: "Contact", href: "/#contact", kind: "section" },
  {
    label: "LinkedIn",
    href: siteLinks.linkedin,
    kind: "external",
  },
];

export const sectionNavigationItems = navigationItems.filter(
  (item) => item.kind === "section",
);
