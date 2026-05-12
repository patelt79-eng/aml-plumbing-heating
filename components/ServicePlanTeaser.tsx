import Link from "next/link";

const included = [
  "Annual boiler service",
  "Priority response on callouts",
  "Safety inspection included",
  "Direct line to Andy",
  "Peace of mind year-round",
];

export default function ServicePlanTeaser() {
  return (
    <section className="bg-brand py-20 px-4" aria-labelledby="plan-heading">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-center gap-12">
          {/* Left */}
          <div className="flex-1">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/60 mb-3">
              Monthly service plan
            </p>
            <h2
              id="plan-heading"
              className="font-black uppercase text-white leading-tight mb-4"
              style={{
                fontFamily: "var(--font-barlow)",
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
              }}
            >
              Protect Your Home
              <br />
              From £9.58 / Month
            </h2>
            <p className="text-white/80 text-base leading-relaxed max-w-md">
              Our service plan gives you complete peace of mind. Annual boiler
              service, priority response, and direct access — all for less than
              the cost of a coffee a day.
            </p>
            <p className="text-white/60 text-xs mt-2">£9.58 + VAT per month · Collected via GoCardless</p>
          </div>

          {/* Right */}
          <div className="lg:w-80">
            <div className="bg-white/10 border border-white/20 rounded-xl p-8">
              <ul className="space-y-3 list-none p-0 m-0 mb-8">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-white">
                    <svg
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      width="18"
                      height="18"
                      className="shrink-0 mt-0.5 text-white/80"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/service-plan"
                className="block w-full text-center bg-white text-brand font-bold py-3.5 rounded hover:bg-gray-50 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-brand"
                style={{ fontFamily: "var(--font-barlow)", fontSize: "1.1rem", minHeight: "48px" }}
              >
                View Plan Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
