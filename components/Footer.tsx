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
    <footer className="bg-dark text-gray-300" role="contentinfo">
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
                className="block text-sm font-semibold text-gray-400 mt-0.5"
                style={{ fontFamily: "var(--font-barlow)" }}
              >
                Plumbing &amp; Heating Ltd
              </span>
            </div>
            <address className="not-italic text-sm text-gray-400">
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
            <p className="mt-4 text-xs text-gray-500">
              Gas Safe Register No.{" "}
              <a
                href="https://www.gassaferegister.co.uk/find-an-engineer/?engineerRegNo=571616"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors duration-150 underline focus:outline-none focus:text-white"
              >
                571616
              </a>
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-4">
              Pages
            </h3>
            <ul className="space-y-0 list-none p-0 m-0">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-2.5 text-sm text-gray-400 hover:text-white transition-colors duration-150 focus:outline-none focus:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Areas */}
          <nav aria-label="Areas served navigation">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-4">
              Areas Covered
            </h3>
            <ul className="space-y-0 list-none p-0 m-0 mb-4">
              {areaLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-2.5 text-sm text-gray-400 hover:text-white transition-colors duration-150 focus:outline-none focus:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="text-xs text-gray-500">
              <p>Open 24 hours, 7 days a week</p>
              <p>Including bank holidays</p>
            </div>
          </nav>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-600">
          <p>
            &copy; {new Date().getFullYear()}{" "}AML Plumbing &amp; Heating Ltd. All rights reserved.
          </p>
          <p>Website by Vimana Labs</p>
        </div>
      </div>
    </footer>
  );
}
