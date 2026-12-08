import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import { Logo } from "@/components/site/logo";
import { LoginForm } from "./login-form";

export const dynamic = "force-dynamic";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;

  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-navy lg:block">
        <Image
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Lagos-Nigeria-Eko-Atlantic-IMG_7308.jpg/1920px-Lagos-Nigeria-Eko-Atlantic-IMG_7308.jpg"
          alt=""
          fill
          priority
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy/80 to-brand-blue/40" />
        <div className="relative flex h-full flex-col justify-between p-12">
          <Logo variant="light" />
          <div>
            <p className="font-display text-4xl leading-tight text-white">
              Building Opportunities.
              <br />
              <span className="text-gold">Creating Possibilities.</span>
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              The Planet Synergy Homes administration dashboard — manage
              enquiries, properties, projects and content.
            </p>
          </div>
          <p className="text-xs uppercase tracking-[0.24em] text-white/35">
            International Trade • Real Estate • Development
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center px-5 py-14 md:px-10">
        <div className="w-full max-w-md">
          <div className="lg:hidden">
            <Logo />
          </div>
          <div className="mt-8 lg:mt-0">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
              <LockKeyhole className="h-6 w-6" />
            </span>
            <h1 className="mt-5 font-display text-3xl text-navy">
              Staff sign in
            </h1>
            <p className="mt-2 text-sm text-ink/60">
              Sign in to manage the Planet Synergy Homes website.
            </p>
          </div>
          <div className="mt-8">
            <LoginForm next={next} />
          </div>
          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-2 text-xs font-semibold text-ink/50 transition-colors hover:text-brand-blue"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to website
          </Link>
        </div>
      </div>
    </div>
  );
}
