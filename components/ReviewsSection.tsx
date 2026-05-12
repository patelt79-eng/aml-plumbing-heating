const reviews = [
  {
    name: "Sarah M.",
    text: "Andy came out the same day our boiler broke down in January. Fixed it within the hour and didn't charge the earth. Brilliant service.",
    rating: 5,
  },
  {
    name: "David T.",
    text: "Really professional. Sorted our central heating issue quickly and explained everything clearly. Would definitely recommend.",
    rating: 5,
  },
  {
    name: "Karen B.",
    text: "Used AML for our annual gas safety cert. Turned up on time, very thorough, certificate issued same day. Excellent.",
    rating: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {[...Array(count)].map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          fill="#CC1F1F"
          width="16"
          height="16"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  return (
    <section className="bg-surface py-20 px-4" aria-labelledby="reviews-heading">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand mb-3">
            What customers say
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h2
              id="reviews-heading"
              className="font-black uppercase text-dark leading-tight"
              style={{
                fontFamily: "var(--font-barlow)",
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
              }}
            >
              5.0 on Google
            </h2>
            <div className="flex items-center gap-2">
              <Stars count={5} />
              <span className="text-sm text-muted">11 reviews</span>
            </div>
          </div>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6 list-none p-0 m-0">
          {reviews.map((review) => (
            <li
              key={review.name}
              className="bg-white border border-gray-100 rounded-lg p-6 shadow-sm"
            >
              <Stars count={review.rating} />
              <blockquote className="mt-4 text-sm text-mid leading-relaxed">
                &ldquo;{review.text}&rdquo;
              </blockquote>
              <p className="mt-4 text-xs font-semibold text-dark">{review.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
