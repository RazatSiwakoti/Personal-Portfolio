// CertificateCard.tsx: one certificate / award card
// Used on the home page (first 3) and on the /certificates page (all of them)
import { FaAward } from "react-icons/fa6";
import type { Award } from "@/data/portfolio";

export default function CertificateCard({ a }: { a: Award }) {
  return (
    <article className="card flex h-full gap-4 p-5 sm:p-6">
      <span className="icon-badge shrink-0" aria-hidden="true">
        <FaAward className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <h3 className="text-lg font-semibold sm:text-xl">{a.title}</h3>
        {a.subject && <p className="mt-1 text-sm sm:text-base">{a.subject}</p>}
        <p className="mt-1 text-sm sm:text-base">
          <strong>{a.school}</strong>
          {a.event && <> · {a.event}</>}
        </p>
        {a.year && (
          <p className="mt-2 font-mono text-xs sm:text-sm">{a.year}</p>
        )}
      </div>
    </article>
  );
}
