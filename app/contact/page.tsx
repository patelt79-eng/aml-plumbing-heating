import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import TrustBar from "@/components/TrustBar";

export const metadata: Metadata = {
  title: "Contact AML Plumbing & Heating Coventry | Get a Free Quote",
  description:
    "Get in touch with AML Plumbing & Heating in Coventry. Call 02476013917 or 07875 176864, or use our enquiry form. Gas Safe registered, available 24/7.",
};

const contactDetails = [
  {
    label: "Landline",
    value: "02476 013917",
    href: "tel:02476013917",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} width={20} height={20} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
      </svg>
    ),
  },
  {
    label: "Mobile",
    value: "07875 176864",
    href: "tel:07875176864",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} width={20} height={20} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
      </svg>
    ),
  },
  {
    label: "Email",
    value: "andy@amlheating.com",
    href: "mailto:andy@amlheating.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} width={20} height={20} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
  },
  {
    label: "Address",
    value: "4 Durham Close, Keresley, Coventry CV7 8NH",
    href: "https://maps.google.com/?q=4+Durham+Close+Keresley+Coventry+CV7+8NH",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} width={20} height={20} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-dark py-16 px-4" aria-labelledby="contact-heading">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand mb-3">
            Get in touch
          </p>
          <h1
            id="contact-heading"
            className="font-black uppercase text-white leading-tight mb-4"
            style={{
              fontFamily: "var(--font-barlow)",
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
            }}
          >
            Contact Us
          </h1>
          <p className="text-gray-400 text-lg max-w-lg">
            For urgent work, call us directly. For quotes and non-emergency
            enquiries, use the form below.
          </p>
        </div>
      </section>

      <TrustBar />

      {/* Contact grid */}
      <section className="bg-white py-16 px-4" aria-label="Contact details and form">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14">
          {/* Left: contact details */}
          <div>
            <h2
              className="font-black uppercase text-dark text-2xl mb-8"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              Call or Message
            </h2>

            <ul className="space-y-5 list-none p-0 m-0 mb-10">
              {contactDetails.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.label === "Address" ? "_blank" : undefined}
                    rel={item.label === "Address" ? "noopener noreferrer" : undefined}
                    className="flex items-start gap-4 group focus:outline-none"
                  >
                    <span className="shrink-0 w-10 h-10 rounded bg-surface border border-gray-200 flex items-center justify-center text-brand mt-0.5 group-hover:border-brand transition-colors duration-150">
                      {item.icon}
                    </span>
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-widest text-muted mb-0.5">
                        {item.label}
                      </span>
                      <span className="block text-dark font-medium group-hover:text-brand transition-colors duration-150">
                        {item.value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="bg-surface border border-gray-200 rounded-lg p-5">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-brand animate-pulse" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-widest text-mid">
                  Open 24 hours
                </span>
              </div>
              <p className="text-sm text-muted leading-relaxed">
                Available every day of the year including weekends and bank
                holidays. Gas Safe Register No. 571616.
              </p>
            </div>
          </div>

          {/* Right: form */}
          <div>
            <h2
              className="font-black uppercase text-dark text-2xl mb-8"
              style={{ fontFamily: "var(--font-barlow)" }}
            >
              Send an Enquiry
            </h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
