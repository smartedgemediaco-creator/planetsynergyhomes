import Link from "next/link";
import { Inbox } from "lucide-react";
import {
  AdminEmpty,
  AdminPageHeader,
  Badge,
  tableClasses,
} from "@/components/admin/admin-ui";
import { getEnquiries } from "@/lib/data";
import {
  enquiryStatuses,
  enquiryStatusLabels,
  enquiryTypes,
} from "@/lib/site";
import { cn, formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

const typeLabels: Record<string, string> = Object.fromEntries(
  enquiryTypes.map((t) => [t.value, t.label]),
);

export default async function AdminEnquiriesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; type?: string; deleted?: string }>;
}) {
  const params = await searchParams;
  const enquiries = await getEnquiries({
    status: params.status,
    type: params.type,
  });

  const buildHref = (next: { status?: string; type?: string }) => {
    const query = new URLSearchParams();
    const status = "status" in next ? next.status : params.status;
    const type = "type" in next ? next.type : params.type;
    if (status) query.set("status", status);
    if (type) query.set("type", type);
    const qs = query.toString();
    return qs ? `/admin/enquiries?${qs}` : "/admin/enquiries";
  };

  return (
    <>
      <AdminPageHeader
        title="Enquiries"
        description="Review, filter and follow up on enquiries submitted through the website."
      />

      {params.deleted ? (
        <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          Enquiry deleted.
        </div>
      ) : null}

      <div className="mb-5 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-bold uppercase tracking-wider text-ink/45">
            Status
          </span>
          <Filter href={buildHref({ status: undefined })} active={!params.status}>
            All
          </Filter>
          {enquiryStatuses.map((status) => (
            <Filter
              key={status.value}
              href={buildHref({ status: status.value })}
              active={params.status === status.value}
            >
              {status.label}
            </Filter>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-bold uppercase tracking-wider text-ink/45">
            Type
          </span>
          <Filter href={buildHref({ type: undefined })} active={!params.type}>
            All
          </Filter>
          {enquiryTypes.map((type) => (
            <Filter
              key={type.value}
              href={buildHref({ type: type.value })}
              active={params.type === type.value}
            >
              {type.label}
            </Filter>
          ))}
        </div>
      </div>

      {enquiries.length ? (
        <div className={tableClasses.wrap}>
          <div className="overflow-x-auto">
            <table className={tableClasses.table}>
              <thead className={tableClasses.thead}>
                <tr>
                  <th className={tableClasses.th}>Name</th>
                  <th className={tableClasses.th}>Contact</th>
                  <th className={tableClasses.th}>Type</th>
                  <th className={tableClasses.th}>Status</th>
                  <th className={tableClasses.th}>Received</th>
                  <th className={tableClasses.th}></th>
                </tr>
              </thead>
              <tbody>
                {enquiries.map((enquiry) => (
                  <tr key={enquiry.id} className={tableClasses.row}>
                    <td className={tableClasses.td}>
                      <Link
                        href={`/admin/enquiries/${enquiry.id}`}
                        className="font-semibold text-navy hover:text-brand-blue"
                      >
                        {enquiry.fullName}
                      </Link>
                      {enquiry.businessName ? (
                        <p className="text-xs text-ink/45">
                          {enquiry.businessName}
                        </p>
                      ) : null}
                    </td>
                    <td className={tableClasses.td}>
                      <a
                        href={`mailto:${enquiry.email}`}
                        className="block text-xs text-brand-blue hover:underline"
                      >
                        {enquiry.email}
                      </a>
                      <a
                        href={`tel:${enquiry.phone}`}
                        className="block text-xs text-ink/50"
                      >
                        {enquiry.phone}
                      </a>
                    </td>
                    <td className={tableClasses.td}>
                      {typeLabels[enquiry.type] ?? enquiry.type}
                    </td>
                    <td className={tableClasses.td}>
                      <Badge
                        status={enquiry.status}
                        label={enquiryStatusLabels[enquiry.status]}
                      />
                    </td>
                    <td className={tableClasses.td}>
                      <span className="text-xs text-ink/50">
                        {formatDate(enquiry.createdAt)}
                      </span>
                    </td>
                    <td className={tableClasses.td}>
                      <Link
                        href={`/admin/enquiries/${enquiry.id}`}
                        className="text-xs font-semibold text-brand-blue hover:text-navy"
                      >
                        View →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <AdminEmpty
          icon={Inbox}
          title="No enquiries found"
          description={
            params.status || params.type
              ? "No enquiries match the selected filters."
              : "Enquiries submitted through the website will appear here."
          }
          action={
            params.status || params.type ? (
              <Link
                href="/admin/enquiries"
                className="text-sm font-semibold text-brand-blue hover:underline"
              >
                Clear filters
              </Link>
            ) : undefined
          }
        />
      )}
    </>
  );
}

function Filter({
  href,
  active,
  children,
}: {
  href: string;
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
        active
          ? "border-brand-blue bg-brand-blue text-white"
          : "border-line bg-white text-navy/70 hover:border-brand-blue hover:text-brand-blue",
      )}
    >
      {children}
    </Link>
  );
}
