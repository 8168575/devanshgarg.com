# devanshgarg.com

Personal website for Devansh Garg, a Computer Science student exploring software development, financial markets and analytical tools.

## Stack

- Next.js App Router and React
- TypeScript
- Tailwind CSS
- Lucide React
- ESLint
- Vercel

The site is static and frontend-only. It does not use a database, authentication, backend services or AI APIs.

## Local development

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

Run the project checks:

```bash
npm run lint
npm run build
```

## Project structure

```text
src/
├── app/                    # App Router pages, layout and global styles
├── components/layout/      # Shared header, footer and navigation UI
└── lib/                    # Shared configuration such as navigation items
public/                     # Public static files such as a future resume
```

Content should stay separate from UI, and Server Components are the default. New folders should be added only when a feature needs them.

## Deployment

The `main` branch is connected to Vercel for production deployment. Feature branches are used for review previews before changes are merged into `main`.
