// /certificates page: every certificate and award in one grid (design to be refined later)
import type { Metadata } from "next";
import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa6";
import CertificateCard from "@/components/CertificateCard";
import { RevealGroup, RevealHeading, RevealItem } from "@/components/Reveal";
import { awards } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Certificates | Razat Siwakoti",
};

export default function CertificatesPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-10 sm:py-14">
      <Link
        href="/"
        className="nav-link-back mb-8 inline-flex items-center gap-2 text-sm"
      >
        <FaArrowLeft className="h-3.5 w-3.5" />
        Back home
      </Link>

      <RevealHeading title="All Certificates & Awards" />

      <RevealGroup className="grid gap-6 md:grid-cols-2">
        {awards.map((a) => (
          <RevealItem key={a.title + a.subject} className="h-full">
            <CertificateCard a={a} />
          </RevealItem>
        ))}
      </RevealGroup>
    </main>
  );
}
