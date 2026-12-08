import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/admin-ui";
import { PropertyForm } from "@/components/admin/property-form";

export const dynamic = "force-dynamic";

export default function NewPropertyPage() {
  return (
    <>
      <Link
        href="/admin/properties"
        className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-ink/50 hover:text-brand-blue"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to properties
      </Link>
      <AdminPageHeader
        title="Add property"
        description="Create a new property or land listing. It will appear on the website once published."
      />
      <PropertyForm />
    </>
  );
}
