import { getSiteSettings } from "@/lib/data";
import { siteConfig } from "@/lib/site";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { WhatsAppButton } from "@/components/site/whatsapp-button";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/planet-synergy-homes-logo.png`,
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    ...(settings.contactEmail ? { email: settings.contactEmail } : {}),
    ...(settings.contactPhone ? { telephone: settings.contactPhone } : {}),
    ...(settings.contactAddress
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress: settings.contactAddress,
            addressCountry: "NG",
          },
        }
      : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <Header
        phone={settings.contactPhone}
        email={settings.contactEmail}
        whatsapp={settings.whatsappNumber}
      />
      <main id="main">{children}</main>
      <Footer settings={settings} />
      <WhatsAppButton number={settings.whatsappNumber} />
    </>
  );
}
