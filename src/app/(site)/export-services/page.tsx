import type { Metadata } from "next";
import Image from "next/image";
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  FileCheck2,
  FileText,
  FlaskConical,
  Globe2,
  Handshake,
  Landmark,
  Leaf,
  PackageCheck,
  ShieldCheck,
  Stethoscope,
  Truck,
} from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { PageHero } from "@/components/site/page-hero";
import { CtaBand } from "@/components/site/cta-band";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { getSiteSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Export Services",
  description:
    "Planet Synergy Homes supports Nigerian exporters with NEPC exporter's certificate assistance, export registration and documentation, product certification guidance and export advisory.",
  alternates: { canonical: "/export-services" },
};

export const dynamic = "force-dynamic";

const services = [
  {
    icon: Landmark,
    title: "Exporter's Certificate Assistance",
    body: "Guidance and support with the registration requirements for a Nigerian Export Promotion Council (NEPC) Exporter's Certificate, including application preparation and follow-up.",
  },
  {
    icon: ClipboardList,
    title: "Export Registration & Documentation",
    body: "Assistance organising business information and preparing the documentation commonly required to register and export.",
  },
  {
    icon: PackageCheck,
    title: "Product-Specific Certification Assistance",
    body: "Support identifying and preparing for the regulatory approvals that may apply to your particular product category.",
  },
  {
    icon: ShieldCheck,
    title: "Export Compliance Guidance",
    body: "Practical guidance on the regulatory and documentary requirements relevant to your product and destination.",
  },
  {
    icon: Handshake,
    title: "Export Advisory",
    body: "Advisory support to help you understand the export process, requirements and the sequence of steps involved.",
  },
  {
    icon: Truck,
    title: "Export Preparation & Logistics Guidance",
    body: "Guidance on preparing goods and documentation for shipment, and understanding the logistics considerations involved.",
  },
];

const assistance = [
  "Understanding registration requirements",
  "Preparing application documents",
  "Organising required business information",
  "Application submission and processing assistance",
  "Following up on applications",
];

const productCertifications = [
  {
    icon: Leaf,
    title: "Agricultural produce",
    body: "May be subject to relevant Nigerian Agricultural Quarantine Service requirements.",
  },
  {
    icon: FlaskConical,
    title: "Processed food",
    body: "May require applicable NAFDAC requirements depending on the product.",
  },
  {
    icon: Stethoscope,
    title: "Animal products",
    body: "May be subject to relevant veterinary requirements.",
  },
  {
    icon: Building2,
    title: "Regulated manufactured products",
    body: "May require applicable standards and certifications.",
  },
];

const documents = [
  {
    title: "Commercial Invoice",
    body: "A document describing the goods, their value and the parties to the transaction.",
  },
  {
    title: "Packing List",
    body: "A detailed list of the goods, packaging and quantities being shipped.",
  },
  {
    title: "Certificate of Origin",
    body: "A document confirming the country in which the goods were produced or manufactured.",
  },
  {
    title: "Nigeria Export Proceeds (NXP) Form",
    body: "A form used in relation to the repatriation of export proceeds through the banking system.",
  },
  {
    title: "Phytosanitary Certificate",
    body: "A certificate that may be required for certain plant and agricultural products.",
  },
  {
    title: "Bill of Lading or Air Waybill",
    body: "The transport document issued by the carrier for sea or air shipment.",
  },
];

const process = [
  {
    icon: Handshake,
    title: "Initial Consultation",
    body: "We discuss your product, destination and objectives.",
  },
  {
    icon: ClipboardCheck,
    title: "Business & Product Assessment",
    body: "We review your business and the product you intend to export.",
  },
  {
    icon: FileCheck2,
    title: "Requirements Identification",
    body: "We help identify the registrations, certifications and documents that may apply.",
  },
  {
    icon: FileText,
    title: "Document Preparation",
    body: "We support the preparation and organisation of the required documents.",
  },
  {
    icon: Globe2,
    title: "Application & Processing",
    body: "We assist with submission and processing, where applicable.",
  },
  {
    icon: CheckCircle2,
    title: "Follow-up & Client Updates",
    body: "We follow up and keep you informed on the status of your application.",
  },
];

export default async function ExportServicesPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <PageHero
        eyebrow="International Trade & Export Services"
        title="Export services that help you move with confidence."
        description="From export registration and documentation to product-specific certification guidance, we support Nigerian exporters through the requirements of international trade."
        crumbs={[{ label: "Export Services" }]}
        image="https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Lagos-Nigeria-Deep-sea-port-Lekki-drone-haze-IMG_6416.jpg/1920px-Lagos-Nigeria-Deep-sea-port-Lekki-drone-haze-IMG_6416.jpg"
      />

      {/* Intro */}
      <Section className="bg-white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <SectionHeading
                eyebrow="How we help"
                title="Practical support for exporters navigating requirements."
                description="Exporting involves a range of registrations, certifications and documents. Planet Synergy Homes helps individuals and businesses understand and prepare for those requirements."
              />
              <div className="mt-6 space-y-5 text-[0.98rem] leading-relaxed text-ink/75">
                <p>
                  We support clients from the initial conversation through to
                  document preparation and application follow-up. Our role is to
                  help you understand what is required, organise the necessary
                  information and move through the process with clarity.
                </p>
                <p>
                  Different products and destinations carry different
                  requirements. We take the time to understand your specific
                  situation rather than applying a one-size-fits-all approach.
                </p>
              </div>
              <div className="mt-7 border-l-2 border-gold bg-mist p-5">
                <div className="flex gap-3">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
                  <p className="text-sm leading-[1.75] text-ink/75">
                    <strong className="font-semibold">Important:</strong>{" "}
                    Planet Synergy Homes facilitates applications and provides
                    guidance. We are not a government authority and do not issue
                    certificates. The relevant agencies remain responsible for
                    assessing and issuing their own approvals.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="sticky top-28 overflow-hidden rounded-xl2">
                <div className="relative aspect-[4/5]">
                  <Image
                    src="https://upload.wikimedia.org/wikipedia/commons/6/64/STS_crane_Lekki_Port2.jpg"
                    alt="Shipping containers at an export terminal"
                    fill
                    sizes="45vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
                  <div className="absolute bottom-0 p-7 text-white">
                    <p className="font-display text-2xl">
                      International trade, supported with care.
                    </p>
                    <p className="mt-2 text-sm text-white/70">
                      Registration • Documentation • Certification guidance
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Services */}
      <Section className="bg-mist">
        <Container>
          <SectionHeading
            eyebrow="Our export services"
            title="Support across the export process."
            description="A range of services designed to help exporters understand and prepare for the requirements of international trade."
          />
          <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <div key={service.title} className="group bg-white p-7 md:p-8">
                <div className="flex items-center justify-between border-b border-line pb-4">
                  <span className="font-display text-2xl text-gold">
                    0{i + 1}
                  </span>
                  <service.icon className="h-4 w-4 text-brand-blue/50" />
                </div>
                <h3 className="mt-6 font-display text-xl font-medium leading-snug text-navy">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-[0.9rem] leading-[1.75] text-ink/65">
                  {service.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Exporter's certificate */}
      <Section className="bg-white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="Exporter's certificate"
                title="Understanding NEPC registration."
              />
              <div className="mt-6 space-y-5 text-[0.98rem] leading-relaxed text-ink/75">
                <p>
                  Nigerian exporters generally need registration with the{" "}
                  <strong className="font-semibold text-navy">
                    Nigerian Export Promotion Council (NEPC)
                  </strong>
                  . The NEPC is the government agency responsible for issuing its
                  Exporter&apos;s Certificate.
                </p>
                <p>
                  Planet Synergy Homes assists clients with understanding the
                  registration requirements, preparing the necessary information
                  and following up on applications. We help make the process
                  clearer — while the NEPC remains the authority that assesses
                  and issues the certificate.
                </p>
              </div>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {assistance.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 border border-line bg-mist/60 p-3.5 text-sm text-navy/80"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-xl2 bg-navy p-8 text-white md:p-10">
              <Landmark className="h-9 w-9 text-gold" />
              <h3 className="mt-5 font-display text-2xl text-white">
                Who issues the certificate?
              </h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-white/65">
                The Exporter&apos;s Certificate is issued by the Nigerian Export
                Promotion Council (NEPC). Our role is to assist with preparation
                and follow-up, not to issue government certificates.
              </p>
              <div className="mt-7 space-y-3 border-t border-white/10 pt-6 text-sm text-white/70">
                <p className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  Guidance on what the registration involves
                </p>
                <p className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  Support organising the documents you need
                </p>
                <p className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  Follow-up and updates on your application
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Product certifications */}
      <Section className="bg-mist">
        <Container>
          <SectionHeading
            eyebrow="Product certifications"
            title="Requirements vary by product."
            description="Different products may require additional regulatory approvals. Not every product requires every certificate — the applicable requirements depend on the product, destination and transaction."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {productCertifications.map((item) => (
              <div
                key={item.title}
                className="border border-line bg-white p-6 transition-colors hover:border-brand-blue"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center border border-line text-brand-blue">
                  <item.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-medium text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-[0.88rem] leading-[1.75] text-ink/65">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm leading-relaxed text-ink/55">
            The information above is general guidance only and does not
            constitute legal or regulatory advice. Requirements should be
            confirmed with the relevant agency for your specific product.
          </p>
        </Container>
      </Section>

      {/* Documentation */}
      <Section className="bg-white">
        <Container>
          <SectionHeading
            eyebrow="Export documentation"
            title="Common export documents."
            description="Export documentation varies depending on the product, destination and transaction. The list below covers some of the documents commonly used in export."
          />
          <div className="mt-12 grid gap-px overflow-hidden rounded-xl2 border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {documents.map((doc) => (
              <div key={doc.title} className="bg-white p-6 md:p-7">
                <FileText className="h-5 w-5 text-gold" />
                <h3 className="mt-3 text-base font-semibold text-navy">
                  {doc.title}
                </h3>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-ink/65">
                  {doc.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Process */}
      <Section className="bg-navy text-white">
        <Container>
          <SectionHeading
            light
            eyebrow="Our export assistance process"
            title="From first conversation to follow-up."
            description="A clear, step-by-step approach to help you understand where you are and what happens next."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {process.map((step, i) => (
              <div
                key={step.title}
                className="relative rounded-xl2 border border-white/10 bg-white/[0.03] p-7"
              >
                <span className="absolute right-6 top-6 font-display text-4xl text-white/10">
                  0{i + 1}
                </span>
                <span className="inline-flex h-11 w-11 items-center justify-center bg-gold text-navy">
                  <step.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-medium text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-[0.9rem] leading-[1.75] text-white/60">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-xl2 border border-white/10 bg-white/[0.03] p-5">
            <p className="flex items-start gap-3 text-sm leading-relaxed text-white/60">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              We do not promise guaranteed government approvals or fixed
              processing times. Approval decisions and timelines rest with the
              relevant authorities.
            </p>
          </div>
        </Container>
      </Section>

      {/* Enquiry form */}
      <Section className="bg-white" id="enquiry">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <SectionHeading
                eyebrow="Export enquiry"
                title="Tell us about your export plans."
                description="Share a few details about your product and destination. A member of our team will follow up to discuss how we can assist."
              />
              <div className="mt-7 space-y-3 rounded-xl2 border border-line bg-mist/60 p-5 text-sm text-ink/70">
                <p className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  No obligation — we&apos;ll help you understand the requirements.
                </p>
                <p className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  Your details are kept confidential.
                </p>
                <p className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  Guidance for both new and existing exporters.
                </p>
              </div>
            </div>
            <div className="rounded-xl2 border border-line bg-white p-6 shadow-card md:p-8">
              <EnquiryForm kind="export" />
            </div>
          </div>
        </Container>
      </Section>

      <CtaBand
        title="Ready to explore export opportunities?"
        description="Talk to our team about your product, destination and the requirements that may apply."
        whatsapp={settings.whatsappNumber}
      />
    </>
  );
}
