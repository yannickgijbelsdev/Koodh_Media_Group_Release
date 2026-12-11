import type { Metadata, Viewport } from "next";
import "@fontsource-variable/outfit";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import "./legacy.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import MotionRuntime from "@/components/motion/MotionRuntime";
import { disciplines, site } from "@/lib/site";

const title = `${site.name} | ${site.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    url: "/",
    title,
    description: site.description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Festival stage photographed by Koodh Media Group" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#150625", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": `${site.url}/#org`,
            name: site.name,
            url: site.url,
            logo: `${site.url}/icon.svg`,
            image: `${site.url}/og.jpg`,
            description: site.description,
            email: site.email,
            identifier: { "@type": "PropertyValue", propertyID: "KVK", value: site.kvk },
            address: { "@type": "PostalAddress", addressLocality: site.base, addressCountry: "NL" },
            areaServed: [{ "@type": "Country", name: "Netherlands" }, { "@type": "Country", name: "Belgium" }],
            parentOrganization: { "@type": "Organization", name: "Koodh", url: site.koodhUrl },
            knowsAbout: ["Radio imaging", "Jingles and music beds", "Sweepers and promos", "Event and festival photography", "Drone photography and video"],
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Services",
              itemListElement: disciplines.map((d) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: d.seoTitle, url: `${site.url}/${d.slug}` },
              })),
            },
          }}
        />
        <Header />
        <div className="frame">
          <main id="main">{children}</main>
          <Footer />
        </div>
        <p className="legal">© {new Date().getFullYear()} Koodh Media Group · {site.tagline} · KVK {site.kvk}</p>
        <MotionRuntime />
      </body>
    </html>
  );
}
