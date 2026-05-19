import Link from "next/link";

export default function EmergencyCTA() {
  return (
    <section
      className="bg-brand py-16 px-4"
      aria-labelledby="emergency-cta-heading"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <div>
          <h2
            id="emergency-cta-heading"
            className="font-black uppercase text-dark leading-tight"
            style={{
              fontFamily: "var(--font-barlow)",
              fontSize: "clamp(1.75rem, 4vw, 3rem)",
            }}
          >
            Boiler broken?
            <br />
            Burst pipe? No heating?
          </h2>
          <p className="text-dark/70 mt-2 text-base">
            We&apos;re available 24 hours a day, 7 days a week.
          </p>

          {/* Call-out price */}
          <div className="mt-4 inline-flex items-baseline gap-2 bg-dark rounded-lg px-5 py-3">
            <span className="text-xs font-bold text-muted uppercase tracking-widest">Emergency Call Out</span>
            <span
              className="font-black text-white"
              style={{ fontFamily: "var(--font-barlow)", fontSize: "1.75rem", lineHeight: 1 }}
            >
              £75
            </span>
            <span className="text-muted font-semibold text-sm">+ VAT</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 shrink-0">
          <a
            href="tel:02476013917"
            className="inline-flex items-center justify-center gap-3 bg-dark text-white font-bold px-8 py-4 rounded hover:bg-mid transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-dark focus:ring-offset-2 focus:ring-offset-brand text-lg"
            style={{ fontFamily: "var(--font-barlow)", minHeight: "56px" }}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true">
              <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
            </svg>
            02476 013917
          </a>
          <Link
            href="/emergency"
            className="inline-flex items-center justify-center gap-2 border-2 border-dark/30 text-dark font-semibold px-6 py-4 rounded hover:border-dark/60 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-dark/50 focus:ring-offset-2 focus:ring-offset-brand"
            style={{ minHeight: "56px" }}
          >
            Emergency Info
          </Link>
        </div>
      </div>
    </section>
  );
}
