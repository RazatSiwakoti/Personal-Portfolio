// page.tsx: the home page. Each section id must match a navbar href (without #)
import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    // w-full: lets the content use the full width (up to max-w-5xl) and line up with the navbar
    <main className="mx-auto w-full max-w-5xl px-6">
      {/* Intro */}
      <Hero />

      {/* scroll-mt-20 stops the sticky navbar from covering each heading */}
      <Experience />
      <Education />
      <Skills />
      <Projects />

      <section id="certificates" className="scroll-mt-20 py-10">
        <h2 className="text-3xl font-bold">Certificates</h2>
      </section>

      <Contact />
    </main>
  );
}
