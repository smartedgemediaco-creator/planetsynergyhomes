import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/admin-ui";
import { ProjectForm } from "@/components/admin/project-form";

export const dynamic = "force-dynamic";

export default function NewProjectPage() {
  return (
    <>
      <Link
        href="/admin/projects"
        className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-ink/50 hover:text-brand-blue"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to projects
      </Link>
      <AdminPageHeader
        title="Add project"
        description="Create a new estate development profile."
      />
      <ProjectForm />
    </>
  );
}
