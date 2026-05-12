import type { Metadata } from "next";
import Link from "next/link";
import TrustBar from "@/components/TrustBar";

export const metadata: Metadata = {
  title: "Emergency Plumber Coventry | 24/7 | AML Plumbing & Heating",
  description:
    "Emergency plumber and heating engineer in Coventry — available 24 hours, 7 days a week. Burst pipes, no heating, boiler breakdowns. Call AML on 02476013917.",
};

const emergencies = [
  "Boiler breakdown or no heating",
  "No hot water",
  "Burst or leaking pipes",
  "Gas leak (evacuate and call National Gas on 0800 111 999 first)",
  "Frozen pipes",
  "Radiator leaks",
  "Blocked drains causing overflow",
];

export default function EmergencyPage() {
  return (
    <>
      {/* Emergency Hero */}
      <section className="bg-dark py-20 px-4" aria-labelledby="emergency-heading">
        <div className="max-w-3xl mx-auto text-center">
          {/* Urgency badge */}
          <div className="inline-flex items-center gap-2 bg-brand/10 border border-brand/30 rounded-full px-4 py-1.5 mb-8">
            <span className="w-2 h-2 rounded-full bg-brand animate-pulse" aria-hidden="true" />
            <span className="text-xs font-semibold text-brand uppercase tracking-widest">
              Available right now
            </span>
          </div>

          <h1
            className="font-black uppercase text-white leading-none mb-6"
            style={{
              fontFamily: "var(--font-barlow)",
              fontSize: "clamp(2.5rem, 7vw, 5rem)",
            }}
          >
            Emergency?
            <br />
            <span style={{ color: "#CC1F1F" }}>Call Us Now.</span>
          </h1>

          <p className="text-gray-400 text-lg mb-10 max-w-lg mx-auto">
            We&apos;re available 24 hours a day, every day of the year.
            No answering machines. No call centres. You speak to Andy directly.
          </p>

          {/* Giant phone CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <a
              href="tel:02476013917"
              className="inline-flex items-center justify-center gap-3 bg-brand text-white font-black px-10 py-5 rounded-lg hover:bg-brand-hover transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2 focus:ring-offset-dark"
              style={{
                fontFamily: "var(--font-barlow)",
                fontSize: "clamp(1.4rem, 3vw, 1.8rem)",
                minHeight: "64px",
              }}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24" aria-hidden="true">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
              </svg>
              02476 013917
            </a>
            <a
              href="tel:07875176864"
              className="inline-flex items-center justify-center gap-3 border-2 border-white/20 text-white font-black px-10 py-5 rounded-lg hover:border-white/40 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-white/40 focus:ring-offset-2 focus:ring-offset-dark"
              style={{
                fontFamily: "var(--font-barlow)",
                fontSize: "clamp(1.2rem, 2.5vw, 1.5rem)",
                minHeight: "64px",
              }}
            >
              07875 176864
            </a>
          </div>

          <p className="text-gray-500 text-sm">
            Gas Safe Register No. 571616 · Coventry-based · 5.0 ★ Google
          </p>
        </div>
      </section>

      <TrustBar />

      {/* What we cover */}
      <section className="bg-white py-16 px-4" aria-labelledby="emergencies-heading">
        <div className="max-w-2xl mx-auto">
          <h2
            id="emergencies-heading"
            className="font-black uppercase text-dark text-3xl mb-8"
            style={{ fontFamily: "var(--font-barlow)" }}
          >
            Emergency Jobs We Cover
          </h2>
          <ul className="space-y-3 list-none p-0 m-0 mb-10">
            {emergencies.map((item) => (
              <li key={item} className="flex items-start gap-3 text-mid">
                <svg
                  viewBox="0 0 20 20"
                  fill="#CC1F1F"
                  width="18"
                  height="18"
                  className="shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-sm leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>

          <div className="bg-surface border border-gray-200 rounded-lg p-6">
            <p className="text-sm text-mid leading-relaxed">
              <strong className="text-dark">Gas leak?</strong> Leave the property, don&apos;t use
              switches or flames, and call the National Gas Emergency Service on{" "}
              <a
                href="tel:08001111999"
                className="text-brand font-semibold hover:underline focus:outline-none focus:underline"
              >
                0800 111 999
              </a>{" "}
              first. Then call us once you&apos;re safe.
            </p>
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/contact"
              className="text-sm text-muted hover:text-dark transition-colors duration-150 underline focus:outline-none focus:text-dark"
            >
              Not an emergency? Submit an enquiry instead.
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
