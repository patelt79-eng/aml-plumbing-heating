import type { Metadata } from "next";
import TrustBar from "@/components/TrustBar";
import EmergencyCTA from "@/components/EmergencyCTA";

export const metadata: Metadata = {
  title: "Monthly Service Plan | AML Plumbing & Heating Coventry",
  description:
    "AML Plumbing & Heating monthly service plan — £9.58 + VAT per month via GoCardless. Annual boiler service, priority callout response, and peace of mind all year. Coventry.",
};

const included = [
  {
    title: "Annual Boiler Service",
    detail:
      "A full boiler service every year, carried out by a Gas Safe registered engineer. Keeps your boiler running safely and efficiently, and often a requirement for manufacturer warranties.",
  },
  {
    title: "Priority Response",
    detail:
      "Plan members go to the top of the queue. When your heating breaks down, you won't wait in line.",
  },
  {
    title: "Safety Inspection",
    detail:
      "We check all visible gas pipework and connections during your annual service — giving you confidence everything is safe.",
  },
  {
    title: "Direct Line to Andy",
    detail:
      "Plan members get a direct number. No call centre, no waiting — just straight through to someone who knows your boiler.",
  },
  {
    title: "Flexible Monthly Payments",
    detail:
      "Collected via GoCardless on a rolling monthly basis. No long-term contract — cancel any time with 30 days' notice.",
  },
];

const faqs = [
  {
    q: "Does the plan cover repair costs?",
    a: "The plan covers the annual service and gives you priority access. Labour and parts for repairs are charged separately at our standard rates, which are discussed with you before any work begins.",
  },
  {
    q: "Can I cancel at any time?",
    a: "Yes. We operate on a rolling monthly basis with 30 days' notice required to cancel. There are no long-term commitments.",
  },
  {
    q: "How do I sign up?",
    a: "Call us on 02476 013917 or send a message via the contact form and we'll set up your GoCardless payment and book your first service.",
  },
  {
    q: "Is the plan available for landlords?",
    a: "Yes. The annual service also satisfies the requirement for a Gas Safety Certificate (CP12), making it ideal for landlords with a single property.",
  },
];

export default function ServicePlanPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-dark py-20 px-4" aria-labelledby="plan-page-heading">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand mb-4">
            Monthly service plan
          </p>
          <h1
            id="plan-page-heading"
            className="font-black uppercase text-white leading-tight mb-6"
            style={{
              fontFamily: "var(--font-barlow)",
              fontSize: "clamp(2.5rem, 7vw, 5rem)",
            }}
          >
            Protect Your Boiler
            <br />
            From{" "}
            <span style={{ color: "#CC1F1F" }}>
              £9.58 + VAT
            </span>
            <br />
            Per Month
          </h1>
          <p className="text-gray-400 text-lg max-w-lg mx-auto">
            Peace of mind for less than the cost of a coffee a day. Annual
            service, priority response, and direct access to Andy.
          </p>
          <p className="text-gray-600 text-sm mt-3">
            Collected via GoCardless · No long-term contract · Cancel any time
          </p>
        </div>
      </section>

      <TrustBar />

      {/* What&apos;s included */}
      <section className="bg-white py-16 px-4" aria-labelledby="included-heading">
        <div className="max-w-4xl mx-auto">
          <h2
            id="included-heading"
            className="font-black uppercase text-dark text-3xl mb-10"
            style={{ fontFamily: "var(--font-barlow)" }}
          >
            What&apos;s Included
          </h2>
          <div className="space-y-6">
            {included.map((item) => (
              <div
                key={item.title}
                className="flex gap-5 p-5 border border-gray-100 rounded-lg hover:border-brand/30 transition-colors duration-150"
              >
                <div className="shrink-0 w-8 h-8 rounded-full bg-brand flex items-center justify-center mt-0.5">
                  <svg
                    viewBox="0 0 16 16"
                    fill="white"
                    width="12"
                    height="12"
                    aria-hidden="true"
                  >
                    <path d="M13.78 4.22a.75.75 0 010 1.06l-7.25 7.25a.75.75 0 01-1.06 0L2.22 9.28a.75.75 0 011.06-1.06L6 10.94l6.72-6.72a.75.75 0 011.06 0z" />
                  </svg>
                </div>
                <div>
                  <h3
                    className="font-bold text-dark text-base uppercase mb-1"
                    style={{ fontFamily: "var(--font-barlow)" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-surface py-12 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2
            className="font-black uppercase text-dark text-2xl mb-3"
            style={{ fontFamily: "var(--font-barlow)" }}
          >
            Join the Plan Today
          </h2>
          <p className="text-muted text-sm mb-6">
            Call us or send a message and we&apos;ll get you set up on GoCardless and
            book your first service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:02476013917"
              className="inline-flex items-center justify-center gap-3 bg-brand text-white font-bold px-8 py-4 rounded hover:bg-brand-hover transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
              style={{ fontFamily: "var(--font-barlow)", fontSize: "1.1rem", minHeight: "52px" }}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
              </svg>
              Call 02476 013917
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-2 border border-gray-300 text-dark font-semibold px-8 py-4 rounded hover:border-gray-400 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-offset-2"
              style={{ minHeight: "52px" }}
            >
              Send an Enquiry
            </a>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-white py-16 px-4" aria-labelledby="faq-heading">
        <div className="max-w-2xl mx-auto">
          <h2
            id="faq-heading"
            className="font-black uppercase text-dark text-3xl mb-8"
            style={{ fontFamily: "var(--font-barlow)" }}
          >
            Common Questions
          </h2>
          <dl className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.q} className="border-b border-gray-100 pb-6 last:border-0">
                <dt
                  className="font-bold text-dark text-base mb-2"
                  style={{ fontFamily: "var(--font-barlow)" }}
                >
                  {faq.q}
                </dt>
                <dd className="text-muted text-sm leading-relaxed">{faq.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <EmergencyCTA />
    </>
  );
}
