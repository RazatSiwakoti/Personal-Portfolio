// Contact.tsx: short intro + direct links on the left, contact form on the right
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaLocationDot,
} from "react-icons/fa6";
import { contact } from "@/data/portfolio";
import ContactForm from "./ContactForm";
import { Reveal, RevealHeading } from "./Reveal";

const links = [
  {
    label: contact.email,
    href: `mailto:${contact.email}`,
    icon: FaEnvelope,
    color: "#ea4335",
  },
  {
    label: "LinkedIn",
    href: contact.linkedin,
    icon: FaLinkedin,
    color: "#0a66c2",
  },
  {
    label: "GitHub",
    href: contact.github,
    icon: FaGithub,
    color: "#6e7681",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 py-16 sm:py-20">
      <RevealHeading index="05" title="Contact" />

      {/* Stacked on phones and tablets, side by side on desktop */}
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
        <Reveal>
          <h3 className="text-xl font-semibold sm:text-2xl">
            Let&apos;s work together
          </h3>
          <p className="mt-3 text-base leading-relaxed sm:text-lg">
            I&apos;m looking for software engineering and IT roles in Sydney.
            Send me a message and I&apos;ll get back to you.
          </p>

          <ul className="mt-6 space-y-3">
            {links.map(({ label, href, icon: Icon, color }) => (
              <li key={label}>
                <a
                  href={href}
                  className="contact-link"
                  style={{ "--brand": color } as React.CSSProperties}
                  {...(href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  <span className="break-all">{label}</span>
                </a>
              </li>
            ))}
            <li className="flex items-center gap-3 text-base">
              <FaLocationDot className="h-5 w-5 shrink-0" />
              {contact.location}
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <ContactForm email={contact.email} />
        </Reveal>
      </div>
    </section>
  );
}
