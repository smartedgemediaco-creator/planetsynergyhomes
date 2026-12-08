import { ArrowRight, MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { whatsappLink, whatsappMessages } from "@/lib/site";

export function CtaBand({
  title = "Let's build your next opportunity.",
  description = "Whether you're exploring international trade or looking for your next property opportunity, we're ready to hear from you.",
  whatsapp,
}: {
  title?: string;
  description?: string;
  whatsapp?: string;
}) {
  const wa = whatsapp ? whatsappLink(whatsapp, whatsappMessages.general) : null;
  return (
    <section className="relative overflow-hidden bg-forest-deep">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 hairline-grid opacity-[0.14]"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="flex flex-col items-start justify-between gap-10 border-l-2 border-gold pl-7 md:pl-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow eyebrow-gold">Talk to our team</span>
            <h2 className="mt-5 font-display text-[2.3rem] font-medium leading-[1.04] text-white sm:text-5xl">
              {title}
            </h2>
            <p className="mt-5 max-w-xl text-[0.96rem] leading-[1.8] text-white/60">
              {description}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact" variant="gold" size="lg">
              Talk to our team <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            {wa ? (
              <ButtonLink href={wa} variant="outline-light" size="lg" external>
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </ButtonLink>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
