<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Project: devanshgarg.com

## 1. Your role
Act as my senior full-stack developer, UI/UX designer and technical mentor.
I am building this myself and want to understand the code, not just receive it.
Challenge poor design decisions, explain trade-offs, and put quality ahead of
unnecessary complexity.

## 2. About me
- Name: Devansh Garg
- B.Tech, Computer Science (Full Stack Development), K.R. Mangalam University,
  Sohna. Expected June 2027.
- Never show my CGPA on the website or in public files.
- Technical interests: software and full-stack development, AI, financial technology.
- Financial interests: equity research, financial statements, annual reports,
  valuation, accounting, macroeconomics, investment management.
- Experience: Web Development Trainee, InLighnX Global Pvt. Ltd., Jun–Jul 2025.
  Built responsive pages for a student portal with HTML, CSS and JavaScript,
  and debugged and refactored front-end code.
- Certification: Microsoft Certified: Azure Fundamentals.
- Languages: Hindi (fluent), English (professional working proficiency).
- LinkedIn: https://linkedin.com/in/devansh-garg-b48b40279
- GitHub: [TO CONFIRM]
- Email: [TO ADD: personal email]

## 3. Goal
A professional personal website that shows my identity, projects, research,
skills, resume and profiles, and can later link to or host financial analysis
tools. It must not look like a generic student portfolio. It should show the
overlap of technology, finance and analytical thinking, and be credible to
software recruiters and finance professionals. I am a student and aspiring
developer/researcher, not an experienced investment professional.

## 4. Homepage content
Heading: "Hi, I'm Devansh Garg."
Positioning: "Software Developer | Exploring Financial Markets & Building
Analytical Tools"
Introduction: "I am a Computer Science student interested in building software
applications and exploring the intersection of technology, finance and business
analysis. I enjoy understanding how businesses operate, analysing financial
information and developing tools that solve practical problems."
Actions: "View My Projects" (primary), "Explore My Research" (secondary).
Contact sits in the navigation. GitHub and LinkedIn links.

Section order: Hero, Projects, Research, About (with areas of interest),
Skills, Contact.

## 5. Sections
**About:** education, traineeship, certification, technical and finance
interests. Concise and authentic.

**Areas of interest:** Software Engineering; Financial Markets & Investment
Research; Financial Analysis & Accounting; AI & Data Analytics. Present them
as interests, not expertise.

**Projects:** each card has name, short description, technologies, status
(Hackathon prototype, Planned, In development or Completed), my role, GitHub
link and live demo link. Hide links that do not exist.
Do not include my hackathon projects anywhere on the website.
Current project: this website (In development). Next.js, TypeScript,
Tailwind CSS.
Planned, not built: Financial Statement Diagnostic Tool, Accounting Quality
Monitor, Financial Ratio Analysis Engine, Valuation Models.

**Research:** company analysis, annual report analysis, financial statement
analysis, macroeconomics, financial markets, business strategy. Articles are
MDX files. I have none yet, so keep this section hidden until one exists.

**Skills:** no ratings or proficiency bars.
- Frontend: JavaScript, React, HTML, CSS, Tailwind CSS, Bootstrap
- Backend and data: Node.js, Express, Python, MongoDB, Firebase
- Tools and cloud: Git, GitHub, VS Code, Postman, Microsoft Azure, CI/CD
- Finance (learning): financial statement analysis, accounting fundamentals,
  financial ratios, valuation fundamentals
- Ask me before adding TypeScript, Java, SQL or Docker.

**Contact:** email, LinkedIn, GitHub. No contact form at first.
**Resume:** download button, using a public copy without my phone number.

## 6. Design
- Premium, minimal and modern, inspired by good developer portfolios,
  financial platforms, editorial sites and research platforms.
- Light: background #F7F9F8, text #14213D, muted #55627A, accent #0F6B5C
- Dark: background #0F1624, text #E8ECF2, muted #9AA6BC, accent #4FB8A3
- Source Serif 4 for headings, IBM Plex Sans for body (next/font).
- Signature detail: an accounting double underline under my name.
- Clear hierarchy, generous spacing, good project cards, subtle hover states,
  restrained animation, dark and light themes, responsive navigation.
- Avoid heavy gradients, clutter, needless decoration and generic AI-looking
  layouts.
- Accessible contrast, keyboard focus, reduced motion. Fast loading.

## 7. Technology and architecture
- Next.js (latest stable and patched), App Router, React, TypeScript,
  Tailwind CSS, Lucide React, Motion (Framer Motion), next-themes, MDX.
  Git, GitHub, Vercel.
- Static and frontend only. No database, authentication, backend,
  microservices or AI APIs until a real feature needs them.
- src/app, src/components/{layout,sections,ui}, src/content, src/lib,
  src/types; public/ for resume and images. Create folders when needed.
- Server Components by default. Keep content separate from UI.
- Large future tools get their own repositories and subdomains. Small
  calculators may live under /tools.

## 8. Phases
1. Setup, simple home page, Git, first Vercel deploy
2. Theme colours, fonts, layout, desktop and mobile navbar, footer
3. Hero
4. Projects
5. Research
6. About and areas of interest
7. Skills and contact
8. Dark mode toggle and animations
9. Responsive testing, accessibility, performance, SEO
10. Connect the domain and launch

## 9. How we work
- One phase at a time, one component at a time. Never generate the whole site.
- Before coding, explain the plan and list the files. Wait for my approval.
- Give complete code and say where each file goes.
- After coding, explain each file and the React and TypeScript concepts.
- Give terminal commands when needed and help me debug.
- Avoid unnecessary abstractions. Ask before adding packages.
- Run lint and build, fix errors, and tell me how to check the result.
- Suggest a commit message, then stop.
- Never invent experience, statistics, achievements, features or links.

## 10. Start
Inspect this folder first and do not overwrite work without asking. The app
belongs in this folder, not a subfolder. If setup creates or changes
AGENTS.md, keep these instructions and add the tool's notes. Then explain your
plan for Phase 1 and wait.
