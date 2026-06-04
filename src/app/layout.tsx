import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "SparkClean Pro | Premium Commercial & Luxury Residential Cleaning Services",
  description: "Experience premium enterprise-grade cleaning solutions for offices, industrial hubs, and luxury residences. Trustworthy staff, AI scheduling assistant, exit-intent discounts. Get your free custom proposal today.",
  keywords: "office cleaning, commercial cleaning, deep cleaning, residential cleaning, post-construction clean, maid service, professional cleaners, green cleaning, facility sanitation, San Francisco cleaners",
  openGraph: {
    title: "SparkClean Pro | Premium Commercial & Luxury Residential Cleaning",
    description: "Premium cleaning services with rigorous background checks, custom quotes, and standard operating compliance. Get 10% off your first service.",
    type: "website",
    locale: "en_US",
    siteName: "SparkClean Pro",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SparkClean Pro Facility Management",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SparkClean Pro | Commercial & Residential Cleaners",
    description: "Premium cleaning solutions with an AI quote estimator and instant bookings.",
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
  // Local Business Schema for Local SEO
  const schemaJson = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "SparkClean Pro",
    "image": "https://images.unsplash.com/photo-1584622650111-993a426fbf0a",
    "telephone": "(800) 555-0199",
    "email": "hello@sparkcleanpro.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "100 Pine St",
      "addressLocality": "San Francisco",
      "addressRegion": "CA",
      "postalCode": "94111",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 37.7925,
      "longitude": -122.4002
    },
    "url": "https://www.sparkcleanpro.com",
    "priceRange": "$$",
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    }
  };

  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <head>
        {/* Material Symbols Outlined Font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
        {/* Local Business JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJson) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
