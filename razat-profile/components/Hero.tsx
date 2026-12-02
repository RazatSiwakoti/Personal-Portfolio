// Hero.tsx: the intro section at the top of the home page
// Left: terminal prompt, headline, about text, resume button
// Right: pixel-swap profile picture, name, role and social links
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa6";
import PixelAvatar from "./PixelAvatar";
import TerminalPrompt from "./TerminalPrompt";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/RazatSiwakoti",
    icon: FaGithub,
    color: "#6e7681", // GitHub grey
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/razat-siwakoti-117541270",
    icon: FaLinkedin,
    color: "#0a66c2", // LinkedIn blue
  },
  {
    label: "Email",
    href: "mailto:razathood07@gmail.com",
    icon: FaEnvelope,
    color: "#ea4335", // Gmail red
  },
];

export default function Hero() {
  return (
    // Phone + tablet: photo block on top (flex-col-reverse). lg (1024px) and up: side by side
    <section className="flex flex-col-reverse items-center gap-10 pt-12 pb-6 sm:gap-12 sm:pt-16 sm:pb-8 lg:min-h-[80vh] lg:flex-row lg:gap-16 lg:pt-28 lg:pb-12">
      {/* ===== LEFT: text ===== */}
      <div className="w-full max-w-2xl flex-1">
        <TerminalPrompt command="whoami" />

        {/* Main headline: the biggest text on the page */}
        <h1 className="mt-4 text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
          Solving Problems Through <span className="accent">Technology.</span>
        </h1>

        {/* About text: uses the grey body colour */}
        <p className="mt-5 text-base leading-relaxed sm:mt-6 sm:text-lg lg:text-xl">
          I&apos;m a software developer with experience in full-stack
          application development and machine learning, with a growing interest
          in artificial intelligence and cybersecurity.
        </p>
        <p className="mt-3 text-base leading-relaxed sm:text-lg lg:text-xl">
          My work spans <strong>web development</strong> and{" "}
          <strong>machine learning</strong>, from designing full-stack
          applications to training predictive models and exploring data-driven
          approaches to real-world problems.
        </p>

        {/* Opens public/resume.pdf in a new tab */}
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="resume-btn mt-8"
        >
          View Resume
        </a>
      </div>

      {/* ===== RIGHT: photo, name and links ===== */}
      <div className="flex shrink-0 flex-col items-center text-center">
        <PixelAvatar
          photo1="/images/lelouch.jpg"
          photo2="/images/razatbg.png"
          alt="Razat Siwakoti"
          fit1={{ zoom: 1.35, focus: "44% 38%" }}
          fit2={{ zoom: 1.5, focus: "47% 44%" }}
        />

        <h2 className="mt-5 text-2xl font-semibold sm:mt-6 sm:text-3xl lg:text-4xl">
          Razat Siwakoti
        </h2>
        <p className="mt-2 text-sm sm:text-base lg:text-lg">
          Software Engineer | IT Professional
        </p>

        {/* Social icons: map() creates one link per item in socialLinks */}
        <ul className="mt-4 flex gap-5">
          {socialLinks.map(({ label, href, icon: Icon, color }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                className="social-link"
                // --brand: the colour this icon turns on hover
                style={{ "--brand": color } as React.CSSProperties}
                // Open websites in a new tab, but not email links
                {...(href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                <Icon className="h-6 w-6" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
