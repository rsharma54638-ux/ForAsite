import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ForAsite — Websites for Shops, Restaurants, Gyms & Academies",
  description: "We build affordable, mobile-friendly websites for local businesses in India. Free sample design first, ready in 5-7 days, WhatsApp support. Starter plans from ₹2,999.",
  keywords: ["website design India", "small business website", "shop website", "restaurant website", "gym website", "academy website", "affordable website", "WhatsApp website"],
  authors: [{ name: "ForAsite" }],
  creator: "ForAsite",
  publisher: "ForAsite",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://forasite.pages.dev",
    siteName: "ForAsite",
    title: "ForAsite — Websites for Shops, Restaurants, Gyms & Academies",
    description: "We build affordable, mobile-friendly websites for local businesses in India. Free sample design first, ready in 5-7 days, WhatsApp support. Starter plans from ₹2,999.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ForAsite - Websites for Local Indian Businesses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ForAsite — Websites for Shops, Restaurants, Gyms & Academies",
    description: "We build affordable, mobile-friendly websites for local businesses in India. Free sample design first, ready in 5-7 days, WhatsApp support. Starter plans from ₹2,999.",
    images: ["/og-image.png"],
  },
  other: {
    "schema.org:WebSite": JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "ForAsite",
      url: "https://forasite.pages.dev",
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: "https://forasite.pages.dev/search?q={search_term_string}",
        },
        "query-input": "required name=search_term_string",
      },
    }),
    "schema.org:Organization": JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "ForAsite",
      url: "https://forasite.pages.dev",
      logo: "https://forasite.pages.dev/logo.svg",
      sameAs: [
        "https://wa.me/919771624330",
        "https://instagram.com/forasite.dev",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91-97716-24330",
        contactType: "customer service",
        availableLanguage: ["English", "Hindi"],
      },
    }),
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#783DEE" },
    { media: "(prefers-color-scheme: dark)", color: "#9B6BFF" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "ForAsite",
    url: "https://forasite.pages.dev",
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "ForAsite",
    url: "https://forasite.pages.dev",
    logo: "https://forasite.pages.dev/logo.svg",
    sameAs: [
      "https://wa.me/919771624330",
      "https://instagram.com/forasite.dev",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-97716-24330",
      contactType: "customer service",
      availableLanguage: ["English", "Hindi"],
    },
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" href="/logo.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/logo.svg" />
        <link rel="manifest" href="/manifest.json" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}