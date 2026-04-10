import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Studio Noor | Luxury Interior Design Dubai",
  description:
    "Award-winning luxury interior design studio in Dubai. Specializing in high-end villas, penthouses, and premium apartments. 3,000+ projects completed across the UAE.",
  keywords:
    "luxury interior design Dubai, villa interior design, penthouse design Dubai, high-end interior designer UAE, premium home design Dubai, interior fit-out Dubai",
  openGraph: {
    title: "Studio Noor | Luxury Interior Design Dubai",
    description:
      "Award-winning luxury interior design studio in Dubai. Specializing in high-end villas, penthouses, and premium apartments.",
    url: "https://studio-noor-zeta.vercel.app",
    siteName: "Studio Noor",
    locale: "en_AE",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Studio Noor - Luxury Interior Design",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Studio Noor | Luxury Interior Design Dubai",
    description:
      "Award-winning luxury interior design studio in Dubai. 3,000+ projects completed.",
    images: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80",
    ],
  },
  alternates: {
    canonical: "https://studio-noor-zeta.vercel.app",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Studio Noor",
  description:
    "Award-winning luxury interior design studio in Dubai specializing in high-end villas and premium apartments.",
  url: "https://studio-noor-zeta.vercel.app",
  telephone: "+971585324519",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Business Bay",
    addressLocality: "Dubai",
    addressCountry: "AE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 25.1865,
    longitude: 55.2622,
  },
  image:
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80",
  priceRange: "$$$",
  openingHours: "Mo-Sa 09:00-18:00",
  areaServed: "Dubai, UAE",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-PLACEHOLDER"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-PLACEHOLDER');
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
