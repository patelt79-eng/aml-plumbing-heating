export const businessSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "Plumber"],
      "@id": "https://amlheating.com/#business",
      name: "AML Plumbing & Heating Ltd",
      url: "https://amlheating.com",
      telephone: ["02476013917", "07875176864"],
      email: "andy@amlheating.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "4 Durham Close, Keresley",
        addressLocality: "Coventry",
        postalCode: "CV7 8NH",
        addressCountry: "GB",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "52.4426",
        longitude: "-1.5467",
      },
      openingHours: "Mo-Su 00:00-24:00",
      priceRange: "££",
      areaServed: ["Coventry", "Keresley", "Bedworth", "Nuneaton"],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "5.0",
        reviewCount: "11",
        bestRating: "5",
        worstRating: "1",
      },
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Professional Certification",
        recognizedBy: {
          "@type": "Organization",
          name: "Gas Safe Register",
        },
        identifier: "571616",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Are you Gas Safe registered?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes — AML Plumbing & Heating Ltd is Gas Safe registered, registration number 571616. You can verify this at gassaferegister.co.uk.",
          },
        },
        {
          "@type": "Question",
          name: "Do you cover emergency callouts?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, we offer 24/7 emergency callouts including weekends and bank holidays. Call 02476013917 or 07875 176864.",
          },
        },
        {
          "@type": "Question",
          name: "What areas do you cover?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We cover Coventry, Keresley, Bedworth, Nuneaton and surrounding CV postcodes.",
          },
        },
        {
          "@type": "Question",
          name: "What is your monthly service plan?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Our service plan is £9.58 + VAT per month, collected via GoCardless. It covers annual boiler servicing and gives you priority response on callouts.",
          },
        },
      ],
    },
  ],
};

export function areaSchema(areaName: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "Plumber"],
        "@id": `https://amlheating.com/areas/${areaName.toLowerCase()}/#business`,
        name: "AML Plumbing & Heating Ltd",
        url: `https://amlheating.com/areas/${areaName.toLowerCase()}`,
        telephone: ["02476013917", "07875176864"],
        email: "andy@amlheating.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: "4 Durham Close, Keresley",
          addressLocality: "Coventry",
          postalCode: "CV7 8NH",
          addressCountry: "GB",
        },
        areaServed: areaName,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://amlheating.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Areas",
            item: "https://amlheating.com/areas",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: areaName,
            item: `https://amlheating.com/areas/${areaName.toLowerCase()}`,
          },
        ],
      },
    ],
  };
}
