import type { Metadata } from "next";
import { Barlow_Condensed, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContacts from "@/components/FloatingContacts";
import { businessSchema } from "@/lib/schema";

const barlow = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AML Plumbing & Heating | Gas Safe Engineer Coventry | 24/7",
    template: "%s | AML Plumbing & Heating Coventry",
  },
  description:
    "AML Plumbing & Heating Ltd — Gas Safe registered engineer serving Coventry, Keresley, Bedworth and Nuneaton. Boiler repairs, installations, central heating. Available 24/7. Call 02476013917.",
  keywords: [
    "plumber Coventry",
    "heating engineer Coventry",
    "boiler repair Coventry",
    "Gas Safe Coventry",
    "emergency plumber Coventry",
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "AML Plumbing & Heating",
    title: "AML Plumbing & Heating | Gas Safe Engineer Coventry | 24/7",
    description:
      "Gas Safe registered plumber and heating engineer covering Coventry, Keresley, Bedworth and Nuneaton. Available 24 hours a day.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${barlow.variable} ${outfit.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased bg-white text-dark">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingContacts />
      </body>
    </html>
  );
}
