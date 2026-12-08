import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";
import { Logo } from "@/components/site/logo";

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col bg-navy text-white">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 md:px-8">
        <Logo variant="light" />
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white/80 transition-colors hover:border-white hover:text-white"
        >
          <Home className="h-3.5 w-3.5" /> Back home
        </Link>
      </div>
      <div className="flex flex-1 items-center justify-center px-5 py-20">
        <div className="max-w-xl text-center">
          <p className="font-display text-[6rem] leading-none text-gold md:text-[8rem]">
            404
          </p>
          <h1 className="mt-4 font-display text-3xl md:text-4xl">
            This page could not be found.
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/60">
            The page you are looking for may have moved or no longer exists. Let
            us help you find your way.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-gold-dark"
            >
              Return home <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
