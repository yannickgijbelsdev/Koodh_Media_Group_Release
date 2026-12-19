import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "@fontsource/poppins/latin-400.css";
import "@fontsource/poppins/latin-500.css";
import "@fontsource/poppins/latin-600.css";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import JsonLd from "@/components/JsonLd";
import { href, isLang, langs } from "@/lib/i18n";
import { services, site } from "@/lib/site";
import { ui } from "@/lib/ui";

type P = { params: Promise<{ lang: string }> };
export const generateStaticParams = () => langs.map((lang) => ({ lang }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return {
    metadataBase: new URL(site.url),
    title: { default: "Koodh Media Group", template: "%s | Koodh Media Group" },
    description: site.description[lang],
    applicationName: "Koodh Media Group",
    robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
    openGraph: { type: "website", siteName: "Koodh Media Group", locale: lang === "nl" ? "nl_NL" : "en_GB", images: [{ url: "/og.png", width: 1200, height: 630, alt: "Koodh Media Group" }] },
    twitter: { card: "summary_large_image" },
  };
}
export const viewport: Viewport = { themeColor: "#150625", width: "device-width", initialScale: 1 };

export default async function Layout({ children, params }: P & { children: React.ReactNode }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} suppressHydrationWarning>
      <body>
        {/* Set before the first paint, so content is only hidden for a reveal when scripts run */}
        <script dangerouslySetInnerHTML={{ __html: "matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.add('js');" }} />
        <a href="#main" className="skip">{ui.skip[lang]}</a>
        <JsonLd data={{
          "@context": "https://schema.org", "@type": "ProfessionalService", "@id": `${site.url}/#org`,
          name: site.name, url: site.url, logo: `${site.url}/icon.png`, image: `${site.url}/og.png`,
          description: site.description[lang], address: { "@type": "PostalAddress", streetAddress: site.address.street, postalCode: site.address.postalCode, addressLocality: site.address.city, addressCountry: site.address.country }, slogan: site.tagline[lang], email: site.email,
          identifier: { "@type": "PropertyValue", propertyID: "KVK", value: site.kvk },
          founder: site.founders.map((name) => ({ "@type": "Person", name })),
          areaServed: [{ "@type": "Country", name: "Netherlands" }, { "@type": "Country", name: "Belgium" }],
          sameAs: [site.koodhUrl],
          hasOfferCatalog: { "@type": "OfferCatalog", name: site.name, itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name[lang], url: site.url + href(lang, `/services/${s.slug}`) } })) },
        }} />
        <Header lang={lang} />
        <main id="main">{children}</main>
        <Footer lang={lang} />
        <Motion />
      </body>
    </html>
  );
}
