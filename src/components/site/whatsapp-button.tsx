"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { whatsappLink, whatsappMessages } from "@/lib/site";

export function WhatsAppButton({ number }: { number?: string }) {
  const pathname = usePathname();
  if (!number) return null;
  if (pathname.startsWith("/admin")) return null;

  const message = pathname.startsWith("/export-services")
    ? whatsappMessages.export
    : pathname.startsWith("/real-estate") || pathname.startsWith("/projects")
      ? whatsappMessages.realEstate
      : whatsappMessages.general;

  const href = whatsappLink(number, message);
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Planet Synergy Homes on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 bg-[#1f9d55] px-4 py-3.5 text-sm font-semibold text-white shadow-[0_16px_40px_-12px_rgba(31,157,85,0.7)] transition-colors hover:bg-[#178a49] md:bottom-7 md:right-7"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap transition-all duration-300 group-hover:max-w-[9rem]">
        Chat with us
      </span>
    </a>
  );
}
