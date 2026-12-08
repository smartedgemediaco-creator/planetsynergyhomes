import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import {
  footerLinks,
  siteConfig,
  whatsappLink,
  whatsappMessages,
} from "@/lib/site";
import type { SiteSettingsMap } from "@/lib/data";
import { Logo } from "./logo";

export function Footer({ settings }: { settings: SiteSettingsMap }) {
  const year = new Date().getFullYear();
  const wa = settings.whatsappNumber
    ? whatsappLink(settings.whatsappNumber, whatsappMessages.general)
    : null;

  return (
    <footer className="relative overflow-hidden bg-forest-deep text-white">
      <div className="h-px w-full bg-gold/50" />
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <div className="grid gap-14 lg:grid-cols-[1.5fr_1fr_1fr_1.35fr]">
          <div>
            <Logo variant="light" />
            <p className="mt-7 max-w-xs text-[0.9rem] leading-[1.8] text-white/55">
              {siteConfig.description}
            </p>
            <p className="mt-7 font-display text-[1.5rem] italic leading-snug text-gold">
              {siteConfig.tagline}
            </p>
          </div>

          <div>
            <h3 className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-white/35">
              Company
            </h3>
            <ul className="mt-6 space-y-3.5 text-sm">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/65 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-white/35">
              Services
            </h3>
            <ul className="mt-6 space-y-3.5 text-sm">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/65 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-white/35">
              Get in touch
            </h3>
            <ul className="mt-6 space-y-4 text-sm text-white/65">
              {settings.contactAddress ? (
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>{settings.contactAddress}</span>
                </li>
              ) : null}
              {settings.contactPhone ? (
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <a
                    href={`tel:${settings.contactPhone.replace(/\s+/g, "")}`}
                    className="transition-colors hover:text-gold"
                  >
                    {settings.contactPhone}
                  </a>
                </li>
              ) : null}
              {settings.contactEmail ? (
                <li className="flex gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <a
                    href={`mailto:${settings.contactEmail}`}
                    className="break-all transition-colors hover:text-gold"
                  >
                    {settings.contactEmail}
                  </a>
                </li>
              ) : null}
            </ul>
            {wa ? (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-1.5 border-b border-gold/40 pb-1 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-gold transition-colors hover:border-gold hover:text-white"
              >
                Chat on WhatsApp <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : null}
          </div>
        </div>

        <div className="mt-16 select-none border-t border-white/10 pt-8">
          <p
            aria-hidden
            className="font-display text-[13vw] font-medium leading-[0.8] tracking-[-0.03em] text-white/[0.04] lg:text-[9rem]"
          >
            Planet Synergy
          </p>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 text-[0.7rem] uppercase tracking-[0.12em] text-white/35 sm:flex-row sm:items-center">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="hidden text-white/25 sm:inline">Nigeria</span>
            <Link href="/insights" className="transition-colors hover:text-white">
              Insights
            </Link>
            <Link href="/contact" className="transition-colors hover:text-white">
              Contact
            </Link>
            <Link href="/admin" className="transition-colors hover:text-white">
              Staff Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
