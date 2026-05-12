export interface Area {
  slug: string;
  name: string;
  headline: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
}

export const areas: Area[] = [
  {
    slug: "coventry",
    name: "Coventry",
    headline: "Plumber & Heating Engineer in Coventry",
    intro:
      "AML Plumbing & Heating Ltd provides reliable plumbing and heating services across Coventry and the surrounding CV postcodes. Whether you need an emergency boiler repair, a new central heating system, or a Gas Safety Certificate for your rental property, our Gas Safe registered engineer is on hand 24 hours a day.",
    metaTitle: "Plumber Coventry | AML Plumbing & Heating | 24/7 Gas Safe",
    metaDescription:
      "Gas Safe registered plumber and heating engineer in Coventry. Boiler repairs, installations, central heating and emergency callouts. Available 24/7. Call 02476013917.",
  },
  {
    slug: "keresley",
    name: "Keresley",
    headline: "Plumber & Heating Engineer in Keresley",
    intro:
      "Based in Keresley ourselves, AML Plumbing & Heating Ltd knows the area well and responds fast. We cover all plumbing and heating work for homes and landlords in Keresley — from boiler breakdowns to full central heating installations — with same-day response when you need it most.",
    metaTitle: "Plumber Keresley | AML Plumbing & Heating | Local & 24/7",
    metaDescription:
      "Local plumber and heating engineer in Keresley, Coventry. Gas Safe registered, 24/7 availability. Boiler repairs, servicing, and emergency callouts. Call 02476013917.",
  },
  {
    slug: "bedworth",
    name: "Bedworth",
    headline: "Plumber & Heating Engineer in Bedworth",
    intro:
      "AML Plumbing & Heating Ltd serves homeowners and landlords across Bedworth with a full range of plumbing and heating services. Gas Safe registered and available day and night, we handle everything from boiler installations to emergency burst pipe repairs — with no hidden charges.",
    metaTitle: "Plumber Bedworth | AML Plumbing & Heating | Gas Safe 24/7",
    metaDescription:
      "Gas Safe registered plumber and heating engineer covering Bedworth. Boiler repairs, installations, emergency callouts available 24/7. Call AML Plumbing & Heating on 02476013917.",
  },
  {
    slug: "nuneaton",
    name: "Nuneaton",
    headline: "Plumber & Heating Engineer in Nuneaton",
    intro:
      "AML Plumbing & Heating Ltd provides trusted plumbing and heating services to homes and rental properties across Nuneaton. Our Gas Safe registered engineer is available around the clock for emergency callouts, boiler repairs, central heating work, and annual gas safety inspections.",
    metaTitle: "Plumber Nuneaton | AML Plumbing & Heating | Gas Safe 24/7",
    metaDescription:
      "Trusted plumber and heating engineer in Nuneaton. Gas Safe registered, available 24/7. Boiler repairs, servicing, emergency callouts and gas safety certificates. Call 02476013917.",
  },
];

export function getArea(slug: string): Area | undefined {
  return areas.find((a) => a.slug === slug);
}
