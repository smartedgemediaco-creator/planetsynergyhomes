"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Mail, Menu, MessageCircle, Phone, X } from "lucide-react";
import { navLinks, whatsappLink, whatsappMessages } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

export function Header({
  phone,
  email,
  whatsapp,
}: {
  phone?: string;
  email?: string;
  whatsapp?: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const wa = whatsapp ? whatsappLink(whatsapp, whatsappMessages.general) : null;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden bg-forest-deep text-white/70 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-2.5 text-[0.68rem] tracking-[0.18em] uppercase">
            <span className="font-medium text-white/55">
              Nigeria &nbsp;—&nbsp; International Trade · Real Estate ·
              Development
            </span>
          <div className="flex items-center gap-6">
            {phone ? (
              <a
                href={`tel:${phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-gold"
              >
                <Phone className="h-3 w-3" />
                {phone}
              </a>
            ) : null}
            {email ? (
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-gold"
              >
                <Mail className="h-3 w-3" />
                {email}
              </a>
            ) : null}
          </div>
        </div>
      </div>

      <div
        className={cn(
          "border-b border-line bg-paper/95 backdrop-blur-md transition-shadow duration-300",
          scrolled && "shadow-[0_18px_40px_-30px_rgba(8,36,26,0.5)]",
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-8">
          <Logo />

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative pb-1 text-[0.7rem] font-semibold uppercase tracking-[0.16em] transition-colors",
                  isActive(link.href)
                    ? "text-brand-blue"
                    : "text-navy/65 hover:text-brand-blue",
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute -bottom-0.5 left-0 h-px bg-gold transition-all duration-300",
                    isActive(link.href) ? "w-full" : "w-0",
                  )}
                />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {wa ? (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="hidden h-11 w-11 items-center justify-center border border-line text-brand-blue transition-colors hover:border-brand-blue sm:inline-flex"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            ) : null}
            <Link
              href="/contact"
              className="hidden items-center gap-2 border border-brand-blue bg-brand-blue px-5 py-3 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:border-navy hover:bg-navy sm:inline-flex"
            >
              Make an enquiry
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="inline-flex h-11 w-11 items-center justify-center border border-line text-navy transition-colors hover:border-brand-blue lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      <div
        className={cn(
          "absolute inset-x-0 top-full z-40 origin-top overflow-y-auto border-b border-line bg-paper transition-all duration-300 lg:hidden",
          open
            ? "pointer-events-auto max-h-[calc(100dvh-4.5rem)] opacity-100"
            : "pointer-events-none max-h-0 opacity-0",
        )}
      >
        <div className="flex min-h-[calc(100dvh-7rem)] flex-col px-6 pb-10 pt-6">
          <nav className="flex flex-col" aria-label="Mobile">
            {navLinks.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-baseline justify-between border-b border-line/70 py-4 transition-colors",
                  isActive(link.href) ? "text-brand-blue" : "text-navy",
                )}
                style={{ transitionDelay: `${i * 20}ms` }}
              >
                <span className="font-display text-2xl">{link.label}</span>
                <span className="text-[0.6rem] font-semibold tracking-[0.2em] text-gold">
                  0{i + 1}
                </span>
              </Link>
            ))}
          </nav>
          <div className="mt-8 flex flex-col gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 border border-brand-blue bg-brand-blue px-6 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-white"
            >
              Make an enquiry <ArrowRight className="h-4 w-4" />
            </Link>
            {wa ? (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-line px-6 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-navy"
              >
                <MessageCircle className="h-4 w-4 text-brand-blue" />
                Chat on WhatsApp
              </a>
            ) : null}
          </div>
          <div className="mt-auto space-y-2 pt-8 text-sm text-ink/60">
            {phone ? <p>{phone}</p> : null}
            {email ? <p>{email}</p> : null}
          </div>
        </div>
      </div>
    </header>
  );
}
