// page.tsx: the home page. Each section id must match a navbar href (without #)
import Hero from "@/components/Hero";

export default function Home() {
  return (
    // w-full: lets the content use the full width (up to max-w-5xl) and line up with the navbar
    <main className="mx-auto w-full max-w-5xl px-6">
      {/* Intro */}
      <Hero />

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
