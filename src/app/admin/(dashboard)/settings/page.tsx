import { KeyRound, Save, ShieldCheck } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/admin-ui";
import { Input, Label, Textarea } from "@/components/forms/field";
import { requireAdmin } from "@/lib/auth";
import { getSiteSettings } from "@/lib/data";
import { changePassword, saveSettings } from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage({
  searchParams,
}: {
  searchParams: Promise<{
    updated?: string;
    pwUpdated?: string;
    pwError?: string;
  }>;
}) {
  const [params, settings, session] = await Promise.all([
    searchParams,
    getSiteSettings(),
    requireAdmin(),
  ]);

  return (
    <>
      <AdminPageHeader
        title="Settings"
        description="Manage contact details, social links and your admin account."
      />

      {params.updated ? (
        <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          Settings saved. Contact details across the website have been updated.
        </div>
      ) : null}
      {params.pwUpdated ? (
        <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          Password updated successfully.
        </div>
      ) : null}
      {params.pwError ? (
        <div className="mb-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {params.pwError}
        </div>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <form action={saveSettings} className="space-y-6">
          <div className="rounded-xl2 border border-line bg-white p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
              Contact information
            </h2>
            <p className="mt-1 text-xs text-ink/50">
              These details appear in the header, footer and contact page.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="contact_phone">Phone number</Label>
                <Input
                  id="contact_phone"
                  name="contact_phone"
                  defaultValue={settings.contactPhone}
                  placeholder="+234 ..."
                />
              </div>
              <div>
                <Label htmlFor="contact_email">Email address</Label>
                <Input
                  id="contact_email"
                  name="contact_email"
                  type="email"
                  defaultValue={settings.contactEmail}
                  placeholder="info@planetsynergy.ng"
                />
              </div>
              <div>
                <Label htmlFor="whatsapp_number">
                  WhatsApp number (international format)
                </Label>
                <Input
                  id="whatsapp_number"
                  name="whatsapp_number"
                  defaultValue={settings.whatsappNumber}
                  placeholder="2348012345678"
                />
                <p className="mt-1 text-xs text-ink/45">
                  Digits only, including country code. Used for WhatsApp buttons.
                </p>
              </div>
              <div>
                <Label htmlFor="business_hours">Business hours</Label>
                <Input
                  id="business_hours"
                  name="business_hours"
                  defaultValue={settings.businessHours}
                  placeholder="Monday – Friday, 9:00am – 5:00pm"
                />
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="contact_address">Office address</Label>
                <Input
                  id="contact_address"
                  name="contact_address"
                  defaultValue={settings.contactAddress}
                  placeholder="Office address"
                />
              </div>
            </div>
          </div>

          <div className="rounded-xl2 border border-line bg-white p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
              Page content
            </h2>
            <p className="mt-1 text-xs text-ink/50">
              Editable introduction and mission text used across the website.
            </p>
            <div className="mt-5 space-y-4">
              <div>
                <Label htmlFor="home_intro">Homepage introduction</Label>
                <Textarea
                  id="home_intro"
                  name="home_intro"
                  defaultValue={settings.homeIntro}
                  className="min-h-24"
                />
              </div>
              <div>
                <Label htmlFor="about_mission">Mission statement</Label>
                <Textarea
                  id="about_mission"
                  name="about_mission"
                  defaultValue={settings.aboutMission}
                  className="min-h-24"
                />
              </div>
              <div>
                <Label htmlFor="about_vision">Vision statement</Label>
                <Textarea
                  id="about_vision"
                  name="about_vision"
                  defaultValue={settings.aboutVision}
                  className="min-h-24"
                />
              </div>
            </div>
          </div>

          <div className="rounded-xl2 border border-line bg-white p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
              Social links
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="facebook_url">Facebook URL</Label>
                <Input
                  id="facebook_url"
                  name="facebook_url"
                  defaultValue={settings.facebookUrl}
                  placeholder="https://facebook.com/..."
                />
              </div>
              <div>
                <Label htmlFor="instagram_url">Instagram URL</Label>
                <Input
                  id="instagram_url"
                  name="instagram_url"
                  defaultValue={settings.instagramUrl}
                  placeholder="https://instagram.com/..."
                />
              </div>
              <div>
                <Label htmlFor="linkedin_url">LinkedIn URL</Label>
                <Input
                  id="linkedin_url"
                  name="linkedin_url"
                  defaultValue={settings.linkedinUrl}
                  placeholder="https://linkedin.com/company/..."
                />
              </div>
              <div>
                <Label htmlFor="twitter_url">X / Twitter URL</Label>
                <Input
                  id="twitter_url"
                  name="twitter_url"
                  defaultValue={settings.twitterUrl}
                  placeholder="https://x.com/..."
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy"
          >
            <Save className="h-4 w-4" /> Save settings
          </button>
        </form>

        <div className="space-y-6">
          <div className="rounded-xl2 border border-line bg-white p-6">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4.5 w-4.5 text-brand-blue" />
              <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
                Account
              </h2>
            </div>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-ink/50">Name</dt>
                <dd className="font-medium text-navy">{session.name}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink/50">Email</dt>
                <dd className="break-all font-medium text-navy">
                  {session.email}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink/50">Role</dt>
                <dd className="font-medium capitalize text-navy">
                  {session.role}
                </dd>
              </div>
            </dl>
          </div>

          <form
            action={changePassword}
            className="rounded-xl2 border border-line bg-white p-6"
          >
            <div className="flex items-center gap-2">
              <KeyRound className="h-4.5 w-4.5 text-brand-blue" />
              <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
                Change password
              </h2>
            </div>
            <div className="mt-4 space-y-3">
              <div>
                <Label htmlFor="currentPassword">Current password</Label>
                <Input
                  id="currentPassword"
                  name="currentPassword"
                  type="password"
                  autoComplete="current-password"
                  required
                />
              </div>
              <div>
                <Label htmlFor="newPassword">New password</Label>
                <Input
                  id="newPassword"
                  name="newPassword"
                  type="password"
                  autoComplete="new-password"
                  minLength={8}
                  required
                />
              </div>
              <div>
                <Label htmlFor="confirmPassword">Confirm new password</Label>
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  minLength={8}
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-brand-blue hover:text-brand-blue"
            >
              Update password
            </button>
          </form>

          <div className="rounded-xl2 border border-line bg-navy/[0.03] p-5 text-xs leading-relaxed text-ink/55">
            Contact details can also be provided through environment variables.
            Values saved here take precedence on the website. Never store
            passwords or API keys in these fields.
          </div>
        </div>
      </div>
    </>
  );
}
