export default function Home() {
  return (
    <section
      id="home"
      aria-labelledby="intro-heading"
      className="flex min-h-[calc(100vh-9rem)] bg-[var(--background)] px-6 py-16 text-[var(--foreground)] sm:px-10 sm:py-24"
    >
      <div className="mx-auto flex w-full max-w-3xl flex-col justify-center">
        <p className="mb-6 text-sm font-medium uppercase tracking-[0.18em] text-[var(--accent)]">
          Personal website
        </p>
        <h1
          id="intro-heading"
          className="max-w-2xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl"
        >
          Hi, I&apos;m <span className="accounting-name">Devansh Garg</span>.
        </h1>
        <p className="mt-8 max-w-2xl text-xl font-medium leading-8 text-[var(--accent)] sm:text-2xl">
          Software Developer <span aria-hidden="true">|</span> Exploring Financial
          Markets &amp; Building Analytical Tools
        </p>
        <p className="mt-6 max-w-xl text-lg leading-8 text-[var(--muted)]">
          I am a Computer Science student interested in building software
          applications and exploring the intersection of technology, finance and
          business analysis. I enjoy understanding how businesses operate,
          analysing financial information and developing tools that solve practical
          problems.
        </p>
      </div>
    </section>
  );
}
