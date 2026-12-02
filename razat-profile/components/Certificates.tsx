// Certificates.tsx: the first 4 certificates / awards (data lives in data/portfolio.ts)
// "View all certificates" link (right of the heading) opens /certificates
import Link from "next/link";
import { awards } from "@/data/portfolio";
import CertificateCard from "./CertificateCard";
import { RevealGroup, RevealHeading, RevealItem } from "./Reveal";

const SHOWN = 4; // how many cards appear on the home page

export default function Certificates() {
  return (
    <section id="certificates" className="scroll-mt-20 py-8 sm:py-10">
      <RevealHeading
        title="Certificates & Awards"
        action={
          <Link href="/certificates" className="view-all">
            View all certificates <span aria-hidden="true">→</span>
          </Link>
        }
      />

      <RevealGroup className="grid gap-6 md:grid-cols-2">
        {awards.slice(0, SHOWN).map((a) => (
          <RevealItem key={a.title + a.subject} className="h-full">
            <CertificateCard a={a} />
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
