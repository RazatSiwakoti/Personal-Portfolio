// Footer.tsx: thin bar at the bottom of every page
// Left: bold motto, then the name (highlighted) and details. Right: the year
export default function Footer() {
  return (
    // mt-auto pushes the footer to the bottom on short pages
    <footer id="site-footer" className="site-footer mt-auto">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-6 pt-6 pb-20 text-center text-sm sm:flex-row sm:items-start sm:justify-between sm:text-left xl:pb-6">
        <div className="space-y-1">
          <p className="font-bold italic">
            &ldquo;If you fake it, make sure you make it.&rdquo;
          </p>
          <p>
            <span className="highlight font-bold">Razat Siwakoti</span>
            <span aria-hidden="true" className="mx-2 opacity-50">
              |
            </span>
            Still learning
            <span aria-hidden="true" className="mx-2 opacity-50">
              |
            </span>
            Sydney NSW, Australia
          </p>
        </div>

        <p>2026</p>
      </div>
    </footer>
  );
}
