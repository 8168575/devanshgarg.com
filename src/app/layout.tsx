import type { Metadata } from "next";
import { IBM_Plex_Sans, Source_Serif_4 } from "next/font/google";
import type { ReactNode } from "react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ThemeProvider } from "@/components/layout/theme-provider";

import "./globals.css";

const sourceSerif = Source_Serif_4({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-heading",
});

const ibmPlexSans = IBM_Plex_Sans({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.devanshgarg.com"),
  title: "Devansh Garg | Software Developer",
  description:
    "The personal website of Devansh Garg, a Computer Science student exploring software development, financial markets and analytical tools.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://www.devanshgarg.com",
    siteName: "devanshgarg.com",
    title: "Devansh Garg | Software Developer",
    description:
      "The personal website of Devansh Garg, a Computer Science student exploring software development, financial markets and analytical tools.",
  },
  twitter: {
    card: "summary",
    title: "Devansh Garg | Software Developer",
    description:
      "The personal website of Devansh Garg, a Computer Science student exploring software development, financial markets and analytical tools.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sourceSerif.variable} ${ibmPlexSans.variable}`}
    >
      <body className="min-h-screen">
        <ThemeProvider>
          <SiteHeader />
          <main id="main-content">{children}</main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
