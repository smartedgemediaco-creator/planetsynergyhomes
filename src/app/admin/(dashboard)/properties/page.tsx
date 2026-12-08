import Link from "next/link";
import Image from "next/image";
import { Building2, ExternalLink, Plus, Pencil } from "lucide-react";
import {
  AdminEmpty,
  AdminPageHeader,
  Badge,
  tableClasses,
} from "@/components/admin/admin-ui";
import { DeleteForm } from "@/components/admin/delete-form";
import { getAllProperties, primaryImage } from "@/lib/data";
import {
  propertyStatusLabels,
  propertyTypeLabels,
} from "@/lib/site";
import { formatDate, formatPrice } from "@/lib/utils";
import { deleteProperty } from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminPropertiesPage({
  searchParams,
}: {
  searchParams: Promise<{ updated?: string; deleted?: string }>;
}) {
  const [{ updated, deleted }, properties] = await Promise.all([
    searchParams,
    getAllProperties(),
  ]);

  return (
    <>
      <AdminPageHeader
        title="Properties"
        description="Manage property and land listings, availability, pricing and photographs."
        actions={
          <Link
            href="/admin/properties/new"
            className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy"
          >
            <Plus className="h-4 w-4" /> Add property
          </Link>
        }
      />

      {updated ? (
        <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          Property saved successfully.
        </div>
      ) : null}
      {deleted ? (
        <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          Property deleted.
        </div>
      ) : null}

      {properties.length ? (
        <div className={tableClasses.wrap}>
          <div className="overflow-x-auto">
            <table className={tableClasses.table}>
              <thead className={tableClasses.thead}>
                <tr>
                  <th className={tableClasses.th}>Property</th>
                  <th className={tableClasses.th}>Type</th>
                  <th className={tableClasses.th}>Price</th>
                  <th className={tableClasses.th}>Status</th>
                  <th className={tableClasses.th}>Visibility</th>
                  <th className={tableClasses.th}>Updated</th>
                  <th className={tableClasses.th}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {properties.map((property) => (
                  <tr key={property.id} className={tableClasses.row}>
                    <td className={tableClasses.td}>
                      <div className="flex items-center gap-3">
                        <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-md bg-mist">
                          <Image
                            src={primaryImage(property.images)}
                            alt=""
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-navy">
                            {property.title}
                          </p>
                          <p className="truncate text-xs text-ink/45">
                            {property.location}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className={tableClasses.td}>
                      {propertyTypeLabels[property.type] ?? property.type}
                    </td>
                    <td className={tableClasses.td}>
                      {property.priceOnRequest
                        ? "On request"
                        : formatPrice(property.price)}
                    </td>
                    <td className={tableClasses.td}>
                      <Badge
                        status={property.status}
                        label={propertyStatusLabels[property.status]}
                      />
                    </td>
                    <td className={tableClasses.td}>
                      <Badge
                        status={property.published ? "published" : "draft"}
                        label={property.published ? "Published" : "Draft"}
                      />
                    </td>
                    <td className={tableClasses.td}>
                      <span className="text-xs text-ink/50">
                        {formatDate(property.updatedAt)}
                      </span>
                    </td>
                    <td className={tableClasses.td}>
                      <div className="flex flex-wrap items-center gap-3">
                        <Link
                          href={`/admin/properties/${property.id}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-brand-blue hover:text-navy"
                        >
                          <Pencil className="h-3.5 w-3.5" /> Edit
                        </Link>
                        <Link
                          href={`/real-estate/${property.slug}`}
                          target="_blank"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-ink/50 hover:text-navy"
                        >
                          <ExternalLink className="h-3.5 w-3.5" /> View
                        </Link>
                        <DeleteForm
                          action={deleteProperty}
                          id={property.id}
                          message={`Delete “${property.title}”? This cannot be undone.`}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <AdminEmpty
          icon={Building2}
          title="No properties yet"
          description="Add your first property or land listing. Published listings appear on the real estate page automatically."
          action={
            <Link
              href="/admin/properties/new"
              className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy"
            >
              <Plus className="h-4 w-4" /> Add property
            </Link>
          }
        />
      )}
    </>
  );
}
