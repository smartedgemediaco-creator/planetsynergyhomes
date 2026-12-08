import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CalendarClock,
  Mail,
  MessageCircle,
  Phone,
  Save,
} from "lucide-react";
import { AdminPageHeader, Badge } from "@/components/admin/admin-ui";
import { DeleteForm } from "@/components/admin/delete-form";
import {
  getEnquiryById,
  getPropertyById,
  getProjectById,
} from "@/lib/data";
import {
  enquiryStatuses,
  enquiryStatusLabels,
  enquiryTypes,
} from "@/lib/site";
import { formatDate } from "@/lib/utils";
import { deleteEnquiry, updateEnquiry } from "../actions";

export const dynamic = "force-dynamic";

const typeLabels: Record<string, string> = Object.fromEntries(
  enquiryTypes.map((t) => [t.value, t.label]),
);

export default async function EnquiryDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ updated?: string }>;
}) {
  const { id } = await params;
  const { updated } = await searchParams;
  const enquiryId = Number(id);
  if (!Number.isFinite(enquiryId)) notFound();
  const enquiry = await getEnquiryById(enquiryId);
  if (!enquiry) notFound();

  const [property, project] = await Promise.all([
    enquiry.propertyId ? getPropertyById(enquiry.propertyId) : Promise.resolve(null),
    enquiry.projectId ? getProjectById(enquiry.projectId) : Promise.resolve(null),
  ]);

  const followUpValue = enquiry.followUpAt
    ? new Date(enquiry.followUpAt).toISOString().slice(0, 10)
    : "";

  const waDigits = enquiry.phone.replace(/[^\d]/g, "");
  const waLink = waDigits
    ? `https://wa.me/${waDigits}?text=${encodeURIComponent(
        `Hello ${enquiry.fullName}, this is Planet Synergy Homes following up on your enquiry.`,
      )}`
    : null;

  return (
    <>
      <Link
        href="/admin/enquiries"
        className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-ink/50 hover:text-brand-blue"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to enquiries
      </Link>

      <AdminPageHeader
        title={enquiry.fullName}
        description={`Enquiry received ${formatDate(enquiry.createdAt)}`}
        actions={
          <Badge
            status={enquiry.status}
            label={enquiryStatusLabels[enquiry.status]}
          />
        }
      />

      {updated ? (
        <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          Enquiry updated successfully.
        </div>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <div className="rounded-xl2 border border-line bg-white p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
              Enquiry details
            </h2>
            <dl className="mt-4 space-y-3 text-sm">
              <Row label="Category" value={typeLabels[enquiry.type] ?? enquiry.type} />
              {enquiry.businessName ? (
                <Row label="Business" value={enquiry.businessName} />
              ) : null}
              <Row
                label="Email"
                value={
                  <a
                    href={`mailto:${enquiry.email}`}
                    className="text-brand-blue hover:underline"
                  >
                    {enquiry.email}
                  </a>
                }
              />
              <Row
                label="Phone"
                value={
                  <a href={`tel:${enquiry.phone}`} className="text-brand-blue hover:underline">
                    {enquiry.phone}
                  </a>
                }
              />
              {enquiry.product ? (
                <Row label="Product" value={enquiry.product} />
              ) : null}
              {enquiry.destinationCountry ? (
                <Row label="Destination" value={enquiry.destinationCountry} />
              ) : null}
              {enquiry.nepcRegistered ? (
                <Row
                  label="NEPC registration"
                  value={
                    enquiry.nepcRegistered === "yes"
                      ? "Yes"
                      : enquiry.nepcRegistered === "no"
                        ? "No"
                        : "Not sure"
                  }
                />
              ) : null}
              {property ? (
                <Row
                  label="Property"
                  value={
                    <Link
                      href={`/real-estate/${property.slug}`}
                      target="_blank"
                      className="text-brand-blue hover:underline"
                    >
                      {property.title}
                    </Link>
                  }
                />
              ) : null}
              {project ? (
                <Row
                  label="Project"
                  value={
                    <Link
                      href={`/projects/${project.slug}`}
                      target="_blank"
                      className="text-brand-blue hover:underline"
                    >
                      {project.name}
                    </Link>
                  }
                />
              ) : null}
            </dl>

            <div className="mt-5 rounded-lg border border-line bg-mist/50 p-4">
              <p className="text-[0.68rem] font-bold uppercase tracking-wider text-ink/45">
                Message
              </p>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-ink/80">
                {enquiry.message || "No message provided."}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={`mailto:${enquiry.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-4 py-2 text-xs font-semibold text-white hover:bg-navy"
              >
                <Mail className="h-3.5 w-3.5" /> Email
              </a>
              <a
                href={`tel:${enquiry.phone}`}
                className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-semibold text-navy hover:border-brand-blue"
              >
                <Phone className="h-3.5 w-3.5" /> Call
              </a>
              {waLink ? (
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-semibold text-navy hover:border-brand-blue"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#1f9d55]" /> WhatsApp
                </a>
              ) : null}
            </div>
          </div>

          <div className="rounded-xl2 border border-line bg-white p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
              Follow-up & internal notes
            </h2>
            <form action={updateEnquiry} className="mt-4 space-y-4">
              <input type="hidden" name="id" value={enquiry.id} />
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="status"
                    className="mb-1.5 block text-[0.78rem] font-semibold uppercase tracking-wider text-navy/70"
                  >
                    Status
                  </label>
                  <select
                    id="status"
                    name="status"
                    defaultValue={enquiry.status}
                    className="w-full rounded-lg border border-line bg-white px-4 py-3 text-sm text-navy focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/15"
                  >
                    {enquiryStatuses.map((status) => (
                      <option key={status.value} value={status.value}>
                        {status.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="followUpAt"
                    className="mb-1.5 block text-[0.78rem] font-semibold uppercase tracking-wider text-navy/70"
                  >
                    Follow-up date
                  </label>
                  <input
                    id="followUpAt"
                    name="followUpAt"
                    type="date"
                    defaultValue={followUpValue}
                    className="w-full rounded-lg border border-line bg-white px-4 py-3 text-sm text-navy focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/15"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="notes"
                  className="mb-1.5 block text-[0.78rem] font-semibold uppercase tracking-wider text-navy/70"
                >
                  Internal notes
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  defaultValue={enquiry.notes ?? ""}
                  placeholder="Record calls, next steps and any internal notes."
                  className="min-h-32 w-full resize-y rounded-lg border border-line bg-white px-4 py-3 text-sm text-navy focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/15"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy"
              >
                <Save className="h-4 w-4" /> Save changes
              </button>
            </form>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-xl2 border border-line bg-white p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
              Timeline
            </h2>
            <ul className="mt-4 space-y-4 text-sm">
              <TimelineItem
                icon={CalendarClock}
                title="Enquiry received"
                value={formatDate(enquiry.createdAt)}
              />
              <TimelineItem
                icon={CalendarClock}
                title="Last updated"
                value={formatDate(enquiry.updatedAt)}
              />
              {enquiry.followUpAt ? (
                <TimelineItem
                  icon={CalendarClock}
                  title="Follow-up scheduled"
                  value={formatDate(enquiry.followUpAt)}
                />
              ) : null}
            </ul>
          </div>

          <div className="rounded-xl2 border border-line bg-white p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
              Danger zone
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-ink/50">
              Deleting an enquiry permanently removes it from the dashboard.
            </p>
            <div className="mt-4">
              <DeleteForm
                action={deleteEnquiry}
                id={enquiry.id}
                label="Delete enquiry"
                message={`Permanently delete the enquiry from ${enquiry.fullName}?`}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function Row({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
      <dt className="w-40 shrink-0 text-xs font-semibold uppercase tracking-wider text-ink/45">
        {label}
      </dt>
      <dd className="text-ink/80">{value}</dd>
    </div>
  );
}

function TimelineItem({
  icon: Icon,
  title,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  value: string;
}) {
  return (
    <li className="flex items-start gap-3">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
      <div>
        <p className="font-medium text-navy">{title}</p>
        <p className="text-xs text-ink/50">{value}</p>
      </div>
    </li>
  );
}
