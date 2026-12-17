export default function Home() {
  return (
    <main className="min-h-screen bg-[#F7F9F8] px-6 py-16 text-[#14213D] sm:px-10 sm:py-24">
      <section
        aria-labelledby="intro-heading"
        className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-3xl flex-col justify-center"
      >
        <p className="mb-6 text-sm font-medium uppercase tracking-[0.18em] text-[#0F6B5C]">
          Personal website
        </p>
        <h1
          id="intro-heading"
          className="max-w-2xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl"
        >
          Hi, I&apos;m <span className="accounting-name">Devansh Garg</span>.
        </h1>
        <p className="mt-8 max-w-2xl text-xl font-medium leading-8 text-[#0F6B5C] sm:text-2xl">
          Software Developer <span aria-hidden="true">|</span> Exploring Financial
          Markets &amp; Building Analytical Tools
        </p>
        <p className="mt-6 max-w-xl text-lg leading-8 text-[#55627A]">
          I am a Computer Science student interested in building software
          applications and exploring the intersection of technology, finance and
          business analysis. I enjoy understanding how businesses operate,
          analysing financial information and developing tools that solve practical
          problems.
        </p>
      </section>
    </main>
  );
}
