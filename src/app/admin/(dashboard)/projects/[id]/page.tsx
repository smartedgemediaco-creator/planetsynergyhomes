import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/admin-ui";
import { ProjectForm } from "@/components/admin/project-form";
import { getProjectById } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const projectId = Number(id);
  if (!Number.isFinite(projectId)) notFound();
  const project = await getProjectById(projectId);
  if (!project) notFound();

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <Link
          href="/admin/projects"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink/50 hover:text-brand-blue"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to projects
        </Link>
        <Link
          href={`/projects/${project.slug}`}
          target="_blank"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue hover:text-navy"
        >
          View on site <ExternalLink className="h-3.5 w-3.5" />
        </Link>
      </div>
      <AdminPageHeader title="Edit project" description={project.name} />
      <ProjectForm
        values={{
          id: project.id,
          name: project.name,
          slug: project.slug,
          location: project.location,
          status: project.status,
          overview: project.overview,
          description: project.description,
          features: project.features,
          facilities: project.facilities,
          propertyTypes: project.propertyTypes,
          images: project.images.map((i) => i.url),
          featured: project.featured,
          published: project.published,
        }}
      />
    </>
  );
}
