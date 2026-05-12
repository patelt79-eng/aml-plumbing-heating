import Link from "next/link";

const areas = [
  { name: "Coventry", href: "/areas/coventry" },
  { name: "Keresley", href: "/areas/keresley" },
  { name: "Bedworth", href: "/areas/bedworth" },
  { name: "Nuneaton", href: "/areas/nuneaton" },
];

const postcodes = ["CV1", "CV2", "CV3", "CV4", "CV5", "CV6", "CV7", "CV8", "CV10", "CV11", "CV12"];

export default function AreasCovered() {
  return (
    <section className="bg-white py-20 px-4" aria-labelledby="areas-heading">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-start gap-12">
          <div className="flex-1">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand mb-3">
              Where we work
            </p>
            <h2
              id="areas-heading"
              className="font-black uppercase text-dark leading-tight mb-6"
              style={{
                fontFamily: "var(--font-barlow)",
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
              }}
            >
              Areas Covered
            </h2>
            <p className="text-muted text-base leading-relaxed max-w-md mb-8">
              We cover Coventry and the surrounding areas. If your postcode
              starts with CV, get in touch — we most likely cover you.
            </p>

            <ul className="grid grid-cols-2 gap-3 list-none p-0 m-0 mb-8 max-w-xs">
              {areas.map((area) => (
                <li key={area.href}>
                  <Link
                    href={area.href}
                    className="flex items-center gap-2 text-dark font-semibold hover:text-brand transition-colors duration-150 focus:outline-none focus:text-brand group"
                  >
                    <svg
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      width="14"
                      height="14"
                      className="text-brand shrink-0"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:w-72">
            <h3
              className="text-xs font-semibold uppercase tracking-widest text-muted mb-4"
            >
              Postcodes served
            </h3>
            <div className="flex flex-wrap gap-2">
              {postcodes.map((pc) => (
                <span
                  key={pc}
                  className="inline-block bg-surface border border-gray-200 text-dark text-xs font-semibold px-3 py-1.5 rounded-full"
                >
                  {pc}
                </span>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted">
              Not sure if we cover your area?{" "}
              <a
                href="tel:02476013917"
                className="text-brand hover:underline focus:outline-none focus:underline"
              >
                Just give us a call.
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
