const trustItems = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={22} height={22} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    label: "Gas Safe Registered",
    detail: "No. 571616",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width={22} height={22} aria-hidden="true">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
    label: "5.0 Google Rating",
    detail: "11 reviews",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={22} height={22} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    label: "Available 24/7",
    detail: "Including weekends",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={22} height={22} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
    label: "Coventry Based",
    detail: "CV postcode coverage",
  },
];

export default function TrustBar() {
  return (
    <section className="bg-surface border-b border-gray-200" aria-label="Trust signals">
      <div className="max-w-6xl mx-auto px-4 py-5">
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-4 list-none m-0 p-0">
          {trustItems.map((item) => (
            <li key={item.label} className="flex items-center gap-3">
              <span className="text-brand shrink-0">{item.icon}</span>
              <span>
                <span className="block text-sm font-semibold text-dark leading-tight">
                  {item.label}
                </span>
                <span className="block text-xs text-muted leading-tight">
                  {item.detail}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
