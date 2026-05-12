import type { Metadata } from "next";
import Link from "next/link";
import TrustBar from "@/components/TrustBar";
import EmergencyCTA from "@/components/EmergencyCTA";

export const metadata: Metadata = {
  title: "Plumbing & Heating Services Coventry | AML Plumbing & Heating",
  description:
    "Full range of plumbing and heating services in Coventry — boiler installation, repair and servicing, central heating, gas safety certificates, emergency callouts. Gas Safe registered. Call 02476013917.",
};

const services = [
  {
    title: "Boiler Installation & Replacement",
    description:
      "Whether your boiler has reached the end of its life or you want a more efficient model, we'll recommend the right boiler for your home and install it to the highest standard. We work with leading manufacturers and ensure everything is commissioned correctly, with full documentation provided.",
    items: [
      "New boiler supply and installation",
      "Like-for-like replacements",
      "System upgrades and conversions",
      "Manufacturer warranty registration",
      "Full commissioning documentation",
    ],
  },
  {
    title: "Boiler Repair & Servicing",
    description:
      "Regular servicing keeps your boiler running safely and extends its lifespan. If your boiler develops a fault, we'll diagnose the problem and get it fixed quickly — often on the same day.",
    items: [
      "Annual boiler service",
      "Fault diagnosis and repair",
      "Pressure issues and bleeding",
      "Thermostat and controls",
      "Parts supply and fitting",
    ],
  },
  {
    title: "Central Heating",
    description:
      "From single radiator installations to complete new systems, we handle all central heating work — installation, upgrades, and repairs. All pipework is neat and tidy, and we leave your home as we found it.",
    items: [
      "Full central heating installation",
      "Radiator installation and replacement",
      "Thermostatic radiator valves (TRVs)",
      "Pump replacement",
      "System flush and power flush",
    ],
  },
  {
    title: "Gas Safety Certificates (CP12)",
    description:
      "Landlords are legally required to have an annual gas safety inspection carried out by a Gas Safe registered engineer. We offer flexible appointment times and issue certificates the same day where possible.",
    items: [
      "Annual landlord gas safety inspection",
      "CP12 certificate issued same day",
      "All gas appliances checked",
      "Flexible appointments for tenants",
      "Reminder service available",
    ],
  },
  {
    title: "Emergency Callouts",
    description:
      "Heating or hot water emergencies happen at the worst possible times. We're available around the clock, every day of the year, to attend urgent callouts across Coventry and the surrounding area.",
    items: [
      "Available 24/7 including bank holidays",
      "Burst pipe repairs",
      "No heating or hot water",
      "Boiler breakdowns",
      "Frozen or leaking pipes",
    ],
    cta: { href: "/emergency", label: "Emergency? Call now" },
  },
  {
    title: "Plumbing Repairs",
    description:
      "From dripping taps to blocked drains, we handle all general plumbing work to a high standard. No job is too small.",
    items: [
      "Leaking taps and valves",
      "Toilet repairs and replacement",
      "Blocked drains",
      "Shower repairs",
      "Outside tap installation",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-dark py-16 px-4" aria-labelledby="services-page-heading">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand mb-3">
            What we do
          </p>
          <h1
            id="services-page-heading"
            className="font-black uppercase text-white leading-tight mb-4"
            style={{
              fontFamily: "var(--font-barlow)",
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
            }}
          >
            Services
          </h1>
          <p className="text-gray-400 text-lg max-w-xl">
            Gas Safe registered plumbing and heating services across Coventry and
            surrounding areas. Available 24 hours a day.
          </p>
        </div>
      </section>

      <TrustBar />

      {/* Services list */}
      <section className="bg-white py-16 px-4" aria-label="Service details">
        <div className="max-w-6xl mx-auto space-y-12">
          {services.map((service, i) => (
            <article
              key={service.title}
              className={`flex flex-col md:flex-row gap-10 ${
                i < services.length - 1
                  ? "pb-12 border-b border-gray-100"
                  : ""
              }`}
            >
              <div className="md:w-8 shrink-0 flex items-start justify-center md:justify-start pt-1 md:pt-0">
                <span
                  className="font-black text-brand/20"
                  style={{ fontFamily: "var(--font-barlow)", fontSize: "3rem", lineHeight: 1 }}
                  aria-hidden="true"
                >
                  0{i + 1}
                </span>
              </div>
              <div className="flex-1">
                <h2
                  className="font-black uppercase text-dark text-2xl mb-3"
                  style={{ fontFamily: "var(--font-barlow)" }}
                >
                  {service.title}
                </h2>
                <p className="text-muted text-sm leading-relaxed mb-5 max-w-2xl">
                  {service.description}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 list-none p-0 m-0">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-mid">
                      <svg
                        viewBox="0 0 16 16"
                        fill="#CC1F1F"
                        width="14"
                        height="14"
                        className="shrink-0 mt-0.5"
                        aria-hidden="true"
                      >
                        <path d="M13.78 4.22a.75.75 0 010 1.06l-7.25 7.25a.75.75 0 01-1.06 0L2.22 9.28a.75.75 0 011.06-1.06L6 10.94l6.72-6.72a.75.75 0 011.06 0z" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
                {service.cta && (
                  <Link
                    href={service.cta.href}
                    className="inline-flex items-center gap-2 mt-5 text-brand font-semibold text-sm hover:gap-3 transition-all duration-150 focus:outline-none focus:underline"
                  >
                    {service.cta.label}
                    <svg viewBox="0 0 20 20" fill="currentColor" width="14" height="14" aria-hidden="true">
                      <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clipRule="evenodd" />
                    </svg>
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <EmergencyCTA />
    </>
  );
}
