export default function HeroSection() {
  return (
    <section
      className="relative bg-dark overflow-hidden"
      aria-label="Hero"
    >
      {/* Background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="absolute -top-20 -right-20 w-96 h-96 rounded-full opacity-5"
          style={{ backgroundColor: "#CC1F1F" }}
        />
        <div
          className="absolute bottom-0 left-0 w-full h-1"
          style={{ backgroundColor: "#CC1F1F" }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 py-20 md:py-28">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-8">
            <span className="w-2 h-2 rounded-full bg-brand animate-pulse" aria-hidden="true" />
            <span className="text-xs font-medium text-gray-300 uppercase tracking-widest">
              Available 24 hours a day
            </span>
          </div>

          {/* Headline */}
          <h1
            className="font-black uppercase leading-none tracking-tight text-white mb-6"
            style={{
              fontFamily: "var(--font-barlow)",
              fontSize: "clamp(3rem, 8vw, 6rem)",
              lineHeight: "0.95",
            }}
          >
            No Heat.
            <br />
            No Hot Water.
            <br />
            <span style={{ color: "#CC1F1F" }}>No Problem.</span>
          </h1>

          {/* Subline */}
          <p className="text-gray-400 text-lg leading-relaxed max-w-xl mb-10">
            AML Plumbing &amp; Heating covers Coventry, Keresley, Bedworth and
            Nuneaton. Gas Safe registered. No call-out charges. Day or night.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="tel:02476013917"
              className="inline-flex items-center justify-center gap-3 bg-brand text-white font-bold px-8 py-4 rounded hover:bg-brand-hover transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2 focus:ring-offset-dark text-lg"
              style={{ fontFamily: "var(--font-barlow)", minHeight: "56px" }}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
              </svg>
              Call 02476 013917
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-2 border border-white/20 text-white font-semibold px-8 py-4 rounded hover:bg-white/5 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-white/30 focus:ring-offset-2 focus:ring-offset-dark text-base"
              style={{ minHeight: "56px" }}
            >
              Get a Free Quote
              <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16" aria-hidden="true">
                <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clipRule="evenodd" />
              </svg>
            </a>
          </div>

          {/* Social proof note */}
          <div className="mt-10 flex items-center gap-3">
            <div className="flex -space-x-1" aria-hidden="true">
              {[...Array(5)].map((_, i) => (
                <svg key={i} viewBox="0 0 20 20" fill="#CC1F1F" width="16" height="16">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="text-sm text-gray-400">
              <span className="font-semibold text-white">5.0</span> on Google · 11 reviews
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
