import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/service-plan", label: "Service Plan" },
  { href: "/emergency", label: "Emergency" },
  { href: "/contact", label: "Contact" },
];

const areaLinks = [
  { href: "/areas/coventry", label: "Coventry" },
  { href: "/areas/keresley", label: "Keresley" },
  { href: "/areas/bedworth", label: "Bedworth" },
  { href: "/areas/nuneaton", label: "Nuneaton" },
];

export default function Footer() {
  return (
    <footer className="bg-dark text-muted" role="contentinfo">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand + contact */}
          <div>
            <div className="mb-4">
              <span
                className="text-3xl font-black text-brand leading-none"
                style={{ fontFamily: "var(--font-barlow)" }}
              >
                AML
              </span>
              <span
                className="block text-sm font-semibold text-muted mt-0.5"
                style={{ fontFamily: "var(--font-barlow)" }}
              >
                Plumbing &amp; Heating Ltd
              </span>
            </div>
            <address className="not-italic text-sm text-muted">
              <p className="mb-1">4 Durham Close, Keresley</p>
              <p className="mb-3">Coventry, CV7 8NH</p>
              <a
                href="tel:02476013917"
                className="block py-3 hover:text-white transition-colors duration-150 focus:outline-none focus:text-white"
              >
                02476 013917
              </a>
              <a
                href="tel:07875176864"
                className="block py-3 hover:text-white transition-colors duration-150 focus:outline-none focus:text-white"
              >
                07875 176864
              </a>
              <a
                href="mailto:andy@amlheating.com"
                className="block py-3 hover:text-white transition-colors duration-150 focus:outline-none focus:text-white"
              >
                andy@amlheating.com
              </a>
            </address>
            {/* Gas Safe logo badge */}
            <a
              href="https://www.gassaferegister.co.uk/find-an-engineer/?engineerRegNo=558212"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2 focus:ring-offset-dark rounded"
              aria-label="Gas Safe Register No. 558212 — verify at gassaferegister.co.uk"
            >
              {/* Gas Safe badge SVG */}
              <svg viewBox="0 0 110 68" xmlns="http://www.w3.org/2000/svg" width="88" height="54" aria-hidden="true">
                <rect width="110" height="68" fill="#000" rx="3"/>
                <polygon points="7,7 7,61 46,34" fill="#FFD700"/>
                <text x="52" y="24" fill="white" fontFamily="Arial Black, Arial, sans-serif" fontSize="13" fontWeight="900">GAS</text>
                <text x="51" y="44" fill="#FFD700" fontFamily="Arial Black, Arial, sans-serif" fontSize="17" fontWeight="900">safe</text>
                <text x="104" y="34" fill="#FFD700" fontFamily="Arial, sans-serif" fontSize="7">®</text>
                <line x1="51" y1="47" x2="103" y2="47" stroke="#FFD700" strokeWidth="1"/>
                <text x="52" y="58" fill="#FFD700" fontFamily="Arial, sans-serif" fontSize="8" letterSpacing="1.5">REGISTER</text>
              </svg>
              {/* Number badge — yellow on black */}
              <span
                className="inline-flex flex-col items-start"
                style={{ background: "#000", padding: "6px 10px", borderRadius: "4px" }}
              >
                <span style={{ color: "#FFD700", fontSize: "9px", fontWeight: "700", letterSpacing: "1.5px", textTransform: "uppercase", lineHeight: 1 }}>
                  Reg. No.
                </span>
                <span style={{ color: "#FFD700", fontSize: "18px", fontFamily: "Arial Black, sans-serif", fontWeight: "900", lineHeight: 1.1 }}>
                  558212
                </span>
              </span>
            </a>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-muted mb-4">
              Pages
            </h3>
            <ul className="space-y-0 list-none p-0 m-0">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-2.5 text-sm text-muted hover:text-white transition-colors duration-150 focus:outline-none focus:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Areas */}
          <nav aria-label="Areas served navigation">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-muted mb-4">
              Areas Covered
            </h3>
            <ul className="space-y-0 list-none p-0 m-0 mb-4">
              {areaLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-2.5 text-sm text-muted hover:text-white transition-colors duration-150 focus:outline-none focus:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="text-xs text-muted">
              <p>Open 24 hours, 7 days a week</p>
              <p>Including bank holidays</p>
            </div>
          </nav>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
          <p>
            &copy; {new Date().getFullYear()}{" "}AML Plumbing &amp; Heating Ltd. All rights reserved.
          </p>
          <p>Website by Vimana Labs</p>
        </div>
      </div>
    </footer>
  );
}
