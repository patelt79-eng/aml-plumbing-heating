import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import TrustBar from "@/components/TrustBar";
import ServicesGrid from "@/components/ServicesGrid";
import ReviewsSection from "@/components/ReviewsSection";
import EmergencyCTA from "@/components/EmergencyCTA";
import { areas, getArea } from "@/lib/areas";
import { areaSchema } from "@/lib/schema";

interface Props {
  params: Promise<{ area: string }>;
}

export async function generateStaticParams() {
  return areas.map((area) => ({ area: area.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { area: slug } = await params;
  const area = getArea(slug);
  if (!area) return {};
  return {
    title: area.metaTitle,
    description: area.metaDescription,
  };
}

export default async function AreaPage({ params }: Props) {
  const { area: slug } = await params;
  const area = getArea(slug);
  if (!area) notFound();

  const schema = areaSchema(area.name);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Header */}
      <section className="bg-dark py-16 px-4" aria-labelledby="area-heading">
        <div className="max-w-6xl mx-auto">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-xs text-gray-500 list-none p-0 m-0">
              <li>
                <Link href="/" className="inline-block py-2 hover:text-gray-300 transition-colors duration-150 focus:outline-none focus:text-gray-300">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <svg viewBox="0 0 20 20" fill="currentColor" width="12" height="12">
                  <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
                </svg>
              </li>
              <li>
                <span className="text-gray-400">Areas</span>
              </li>
              <li aria-hidden="true">
                <svg viewBox="0 0 20 20" fill="currentColor" width="12" height="12">
                  <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
                </svg>
              </li>
              <li>
                <span className="text-gray-300" aria-current="page">{area.name}</span>
              </li>
            </ol>
          </nav>

          <p className="text-xs font-semibold uppercase tracking-widest text-brand mb-3">
            Local coverage
          </p>
          <h1
            id="area-heading"
            className="font-black uppercase text-white leading-tight mb-5"
            style={{
              fontFamily: "var(--font-barlow)",
              fontSize: "clamp(2rem, 6vw, 4rem)",
            }}
          >
            {area.headline}
          </h1>
          <p className="text-gray-400 text-base leading-relaxed max-w-2xl mb-8">
            {area.intro}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="tel:02476013917"
              className="inline-flex items-center justify-center gap-3 bg-brand text-white font-bold px-8 py-4 rounded hover:bg-brand-hover transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2 focus:ring-offset-dark"
              style={{ fontFamily: "var(--font-barlow)", fontSize: "1.1rem", minHeight: "52px" }}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
              </svg>
              Call 02476 013917
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 border border-white/20 text-white font-semibold px-8 py-4 rounded hover:bg-white/5 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-white/30 focus:ring-offset-2 focus:ring-offset-dark"
              style={{ minHeight: "52px" }}
            >
              Get a Free Quote
            </Link>
          </div>
        </div>
      </section>

      <TrustBar />
      <ServicesGrid />
      <ReviewsSection />
      <EmergencyCTA />
    </>
  );
}
