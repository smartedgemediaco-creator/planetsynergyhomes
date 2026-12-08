import type { Metadata } from "next";
import Link from "next/link";
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { PageHero } from "@/components/site/page-hero";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { getSiteSettings } from "@/lib/data";
import {
  enquiryTypes,
  whatsappLink,
  whatsappMessages,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Planet Synergy Homes about export services, property purchase, land acquisition, estate development or general enquiries.",
  alternates: { canonical: "/contact" },
};

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const wa = settings.whatsappNumber
    ? whatsappLink(settings.whatsappNumber, whatsappMessages.general)
    : null;

  const contactCards = [
    {
      icon: Phone,
      label: "Phone",
      value: settings.contactPhone || "Phone number coming soon",
      href: settings.contactPhone
        ? `tel:${settings.contactPhone.replace(/\s+/g, "")}`
        : undefined,
    },
    {
      icon: Mail,
      label: "Email",
      value: settings.contactEmail || "Email address coming soon",
      href: settings.contactEmail ? `mailto:${settings.contactEmail}` : undefined,
    },
    {
      icon: MapPin,
      label: "Office",
      value: settings.contactAddress || "Office address coming soon",
    },
    {
      icon: Clock,
      label: "Business hours",
      value: settings.businessHours,
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's talk about your next opportunity."
        description="Whether you're exploring international trade or looking for your next property opportunity, we're ready to hear from you."
        crumbs={[{ label: "Contact Us" }]}
        image="https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Lagos_skyline.jpg/1920px-Lagos_skyline.jpg"
      />

      <Section className="bg-white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <SectionHeading
                eyebrow="Get in touch"
                title="We'd be glad to help."
                description="Share a few details about your enquiry and the right member of our team will follow up."
              />

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {contactCards.map((card) => {
                  const content = (
                    <>
                      <span className="inline-flex h-10 w-10 items-center justify-center border border-line bg-mist text-brand-blue">
                        <card.icon className="h-4 w-4" />
                      </span>
                      <p className="mt-3 text-[0.68rem] font-bold uppercase tracking-wider text-ink/45">
                        {card.label}
                      </p>
                      <p className="mt-1 text-sm font-medium text-navy">
                        {card.value}
                      </p>
                    </>
                  );
                  return card.href ? (
                    <a
                      key={card.label}
                      href={card.href}
                      className="rounded-xl2 border border-line bg-white p-5 transition-colors hover:border-brand-blue"
                    >
                      {content}
                    </a>
                  ) : (
                    <div
                      key={card.label}
                      className="rounded-xl2 border border-line bg-white p-5"
                    >
                      {content}
                    </div>
                  );
                })}
              </div>

              {wa ? (
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex items-center gap-4 bg-[#1f9d55] p-5 text-white transition-colors hover:bg-[#178a49]"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center border border-white/25 bg-white/10">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-bold">
                      Chat with us on WhatsApp
                    </span>
                    <span className="block text-xs text-white/75">
                      Fastest way to reach our team
                    </span>
                  </span>
                </a>
              ) : null}

              <div className="mt-8 rounded-xl2 border border-line bg-mist/60 p-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-navy">
                  Business enquiry categories
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {enquiryTypes.map((type) => (
                    <span
                      key={type.value}
                      className="border border-line bg-white px-3 py-1.5 text-xs font-medium text-navy/70"
                    >
                      {type.label}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-4 text-sm">
                  <Link
                    href="/export-services"
                    className="font-semibold text-brand-blue hover:text-navy"
                  >
                    Export services →
                  </Link>
                  <Link
                    href="/real-estate"
                    className="font-semibold text-brand-blue hover:text-navy"
                  >
                    Real estate →
                  </Link>
                </div>
              </div>
            </div>

            <div className="rounded-xl2 border border-line bg-white p-6 shadow-card md:p-8">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center bg-brand-blue text-white">
                  <Send className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-display text-xl text-navy">
                    Send us an enquiry
                  </h2>
                  <p className="text-xs text-ink/55">
                    Fields marked * are required
                  </p>
                </div>
              </div>
              <div className="mt-6">
                <EnquiryForm kind="contact" />
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
