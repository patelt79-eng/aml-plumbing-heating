const reasons = [
  {
    title: "Local & Reliable",
    body: "Based in Keresley, we know Coventry. When you call, you speak to Andy directly — no call centre, no third-party contractors.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} width={28} height={28} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
  },
  {
    title: "Gas Safe Registered",
    body: "All gas work is carried out by a qualified Gas Safe registered engineer. Registration No. 571616 — verifiable at gassaferegister.co.uk.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} width={28} height={28} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    title: "No Hidden Charges",
    body: "Transparent pricing before any work starts. No surprise fees, no inflated call-out charges. You know what you're paying.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} width={28} height={28} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export default function WhyAML() {
  return (
    <section className="bg-dark py-20 px-4" aria-labelledby="why-heading">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand mb-3">
            Why choose us
          </p>
          <h2
            id="why-heading"
            className="font-black uppercase text-white leading-tight"
            style={{
              fontFamily: "var(--font-barlow)",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
            }}
          >
            What Sets AML Apart
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reasons.map((reason) => (
            <div key={reason.title} className="border-l-2 border-brand pl-6">
              <span className="block text-brand mb-4">{reason.icon}</span>
              <h3
                className="font-bold text-white text-xl uppercase mb-3"
                style={{ fontFamily: "var(--font-barlow)" }}
              >
                {reason.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">{reason.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
