// page.tsx: the home page. Each section id must match a navbar href (without #)
export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-6">
      {/* Intro */}

      <section className="py-20">
        <h1 className="text-4xl font-bold">Razat Siwakoti ---------h1</h1>
        <p className="mt-2 text-lg">
          Software Engineer | AI Engineer | IT------p1
        </p>

        <h2> I do things</h2>

        <p>
          {" "}
          This is a <strong>bold part</strong> as well
        </p>

        <button className="rounded-lg border border-gray-300 px-5 py-2 text-sm font-medium transition hover:bg-gray-100">
          Resume
        </button>
      </section>

      {/* scroll-mt-20 stops the sticky navbar from covering each heading */}
      <section id="experience" className="scroll-mt-20 py-10">
        <h2 className="text-3xl font-bold">Experience</h2>
      </section>

      <section id="projects" className="scroll-mt-20 py-10">
        <h2 className="text-3xl font-bold">Projects</h2>
        <p> This is my project Section</p>
      </section>

      <section id="certificates" className="scroll-mt-20 py-10">
        <h2 className="text-3xl font-bold">Certificates</h2>
      </section>

      <section id="contact" className="scroll-mt-20 py-10">
        <h2 className="text-3xl font-bold">Contact</h2>
      </section>
    </main>
  );
}
