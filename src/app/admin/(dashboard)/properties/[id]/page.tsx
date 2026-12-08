import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/admin-ui";
import { PropertyForm } from "@/components/admin/property-form";
import { getPropertyById } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function EditPropertyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const propertyId = Number(id);
  if (!Number.isFinite(propertyId)) notFound();
  const property = await getPropertyById(propertyId);
  if (!property) notFound();

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <Link
          href="/admin/properties"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink/50 hover:text-brand-blue"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to properties
        </Link>
        <Link
          href={`/real-estate/${property.slug}`}
          target="_blank"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue hover:text-navy"
        >
          View on site <ExternalLink className="h-3.5 w-3.5" />
        </Link>
      </div>
      <AdminPageHeader
        title="Edit property"
        description={property.title}
      />
      <PropertyForm
        values={{
          id: property.id,
          title: property.title,
          slug: property.slug,
          type: property.type,
          status: property.status,
          location: property.location,
          price: property.price ?? "",
          priceOnRequest: property.priceOnRequest,
          description: property.description,
          features: property.features,
          images: property.images.map((i) => i.url),
          featured: property.featured,
          published: property.published,
        }}
      />
    </>
  );
}
