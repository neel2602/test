import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://syncsignature.com"),
  title: {
    default:
      "SyncSignature — Professional Email Signature Management for Teams & Companies",
    template: "%s | SyncSignature",
  },
  description:
    "Create, deploy, and manage professional email signatures across your entire organisation. SyncSignature automates signature updates for Google Workspace and Microsoft 365 — consistently, at scale.",
  keywords: [
    "email signature management",
    "email signature software",
    "professional email signature",
    "email signature generator",
    "company email signatures",
    "Google Workspace email signature",
    "Microsoft 365 email signature",
    "team email signature",
    "branded email signature",
    "email signature tool",
    "centralised email signature",
    "email signature deployment",
    "SyncSignature",
  ],
  authors: [{ name: "SyncSignature", url: "https://syncsignature.com" }],
  creator: "SyncSignature",
  publisher: "SyncSignature",
  category: "Software",
  applicationName: "SyncSignature",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://syncsignature.com",
    siteName: "SyncSignature",
    title:
      "SyncSignature — Professional Email Signature Management for Teams & Companies",
    description:
      "The email signature platform that gives your company total control — create, deploy, and update professional signatures for every employee automatically.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SyncSignature — Email signature management platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SyncSignature — Email Signature Management for Teams",
    description:
      "Create and deploy branded email signatures across your whole company. Integrates with Google Workspace and Microsoft 365.",
    images: ["/og-image.png"],
    creator: "@syncsignature",
    site: "@syncsignature",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://syncsignature.com",
  },
};

export const viewport: Viewport = {
  themeColor: "#7c3aed",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://syncsignature.com/#organization",
      name: "SyncSignature",
      url: "https://syncsignature.com",
      logo: {
        "@type": "ImageObject",
        url: "https://syncsignature.com/logo.png",
      },
      sameAs: [
        "https://twitter.com/syncsignature",
        "https://linkedin.com/company/syncsignature",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        email: "hello@syncsignature.com",
        contactType: "customer support",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://syncsignature.com/#website",
      url: "https://syncsignature.com",
      name: "SyncSignature",
      publisher: { "@id": "https://syncsignature.com/#organization" },
      inLanguage: "en-US",
    },
    {
      "@type": "SoftwareApplication",
      name: "SyncSignature",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, Chrome Extension",
      offers: [
        {
          "@type": "Offer",
          name: "Free Plan",
          price: "0",
          priceCurrency: "USD",
        },
        {
          "@type": "Offer",
          name: "Solo Plan",
          price: "5",
          priceCurrency: "USD",
          billingIncrement: "Monthly",
        },
        {
          "@type": "Offer",
          name: "Business Plan",
          price: "2.5",
          priceCurrency: "USD",
          billingIncrement: "Monthly per user",
        },
      ],
      description:
        "SyncSignature is a professional email signature management platform for companies and individuals. Create, deploy, and centralise email signatures across Google Workspace and Microsoft 365.",
      url: "https://syncsignature.com",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://app.syncsignature.com" />
      </head>
      <body
        className="antialiased overflow-x-hidden"
      >
        {children}
      </body>
    </html>
  );
}
