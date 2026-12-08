import Link from "next/link";
import Image from "next/image";
import { ExternalLink, FolderKanban, Pencil, Plus } from "lucide-react";
import {
  AdminEmpty,
  AdminPageHeader,
  Badge,
  tableClasses,
} from "@/components/admin/admin-ui";
import { DeleteForm } from "@/components/admin/delete-form";
import { getAllProjects, primaryImage } from "@/lib/data";
import { projectStatusLabels } from "@/lib/site";
import { formatDate } from "@/lib/utils";
import { deleteProject } from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ updated?: string; deleted?: string }>;
}) {
  const [{ updated, deleted }, projects] = await Promise.all([
    searchParams,
    getAllProjects(),
  ]);

  return (
    <>
      <AdminPageHeader
        title="Projects"
        description="Manage estate developments, their status, facilities and galleries."
        actions={
          <Link
            href="/admin/projects/new"
            className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy"
          >
            <Plus className="h-4 w-4" /> Add project
          </Link>
        }
      />

      {updated ? (
        <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          Project saved successfully.
        </div>
      ) : null}
      {deleted ? (
        <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          Project deleted.
        </div>
      ) : null}

      {projects.length ? (
        <div className={tableClasses.wrap}>
          <div className="overflow-x-auto">
            <table className={tableClasses.table}>
              <thead className={tableClasses.thead}>
                <tr>
                  <th className={tableClasses.th}>Project</th>
                  <th className={tableClasses.th}>Status</th>
                  <th className={tableClasses.th}>Visibility</th>
                  <th className={tableClasses.th}>Updated</th>
                  <th className={tableClasses.th}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project) => (
                  <tr key={project.id} className={tableClasses.row}>
                    <td className={tableClasses.td}>
                      <div className="flex items-center gap-3">
                        <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-md bg-mist">
                          <Image
                            src={primaryImage(project.images)}
                            alt=""
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-navy">
                            {project.name}
                          </p>
                          <p className="truncate text-xs text-ink/45">
                            {project.location}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className={tableClasses.td}>
                      <Badge
                        status={project.status}
                        label={projectStatusLabels[project.status]}
                      />
                    </td>
                    <td className={tableClasses.td}>
                      <Badge
                        status={project.published ? "published" : "draft"}
                        label={project.published ? "Published" : "Draft"}
                      />
                    </td>
                    <td className={tableClasses.td}>
                      <span className="text-xs text-ink/50">
                        {formatDate(project.updatedAt)}
                      </span>
                    </td>
                    <td className={tableClasses.td}>
                      <div className="flex flex-wrap items-center gap-3">
                        <Link
                          href={`/admin/projects/${project.id}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-brand-blue hover:text-navy"
                        >
                          <Pencil className="h-3.5 w-3.5" /> Edit
                        </Link>
                        <Link
                          href={`/projects/${project.slug}`}
                          target="_blank"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-ink/50 hover:text-navy"
                        >
                          <ExternalLink className="h-3.5 w-3.5" /> View
                        </Link>
                        <DeleteForm
                          action={deleteProject}
                          id={project.id}
                          message={`Delete “${project.name}”? This cannot be undone.`}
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
          icon={FolderKanban}
          title="No projects yet"
          description="Create your first development project. Published projects appear on the Our Projects page."
          action={
            <Link
              href="/admin/projects/new"
              className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy"
            >
              <Plus className="h-4 w-4" /> Add project
            </Link>
          }
        />
      )}
    </>
  );
}
