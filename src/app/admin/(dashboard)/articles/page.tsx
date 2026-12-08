import Link from "next/link";
import { ExternalLink, Newspaper, Pencil, Plus } from "lucide-react";
import {
  AdminEmpty,
  AdminPageHeader,
  Badge,
  tableClasses,
} from "@/components/admin/admin-ui";
import { DeleteForm } from "@/components/admin/delete-form";
import { getAllArticles } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import { deleteArticle } from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminArticlesPage({
  searchParams,
}: {
  searchParams: Promise<{ updated?: string; deleted?: string }>;
}) {
  const [{ updated, deleted }, articles] = await Promise.all([
    searchParams,
    getAllArticles(),
  ]);

  return (
    <>
      <AdminPageHeader
        title="Insights"
        description="Write and publish articles on export, trade and real estate."
        actions={
          <Link
            href="/admin/articles/new"
            className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy"
          >
            <Plus className="h-4 w-4" /> New article
          </Link>
        }
      />

      {updated ? (
        <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          Article saved successfully.
        </div>
      ) : null}
      {deleted ? (
        <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          Article deleted.
        </div>
      ) : null}

      {articles.length ? (
        <div className={tableClasses.wrap}>
          <div className="overflow-x-auto">
            <table className={tableClasses.table}>
              <thead className={tableClasses.thead}>
                <tr>
                  <th className={tableClasses.th}>Title</th>
                  <th className={tableClasses.th}>Category</th>
                  <th className={tableClasses.th}>Status</th>
                  <th className={tableClasses.th}>Published</th>
                  <th className={tableClasses.th}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {articles.map((article) => (
                  <tr key={article.id} className={tableClasses.row}>
                    <td className={tableClasses.td}>
                      <p className="max-w-md truncate font-semibold text-navy">
                        {article.title}
                      </p>
                      <p className="truncate text-xs text-ink/45">
                        /insights/{article.slug}
                      </p>
                    </td>
                    <td className={tableClasses.td}>{article.category}</td>
                    <td className={tableClasses.td}>
                      <Badge
                        status={article.published ? "published" : "draft"}
                        label={article.published ? "Published" : "Draft"}
                      />
                    </td>
                    <td className={tableClasses.td}>
                      <span className="text-xs text-ink/50">
                        {article.publishedAt
                          ? formatDate(article.publishedAt)
                          : "—"}
                      </span>
                    </td>
                    <td className={tableClasses.td}>
                      <div className="flex flex-wrap items-center gap-3">
                        <Link
                          href={`/admin/articles/${article.id}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-brand-blue hover:text-navy"
                        >
                          <Pencil className="h-3.5 w-3.5" /> Edit
                        </Link>
                        <Link
                          href={`/insights/${article.slug}`}
                          target="_blank"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-ink/50 hover:text-navy"
                        >
                          <ExternalLink className="h-3.5 w-3.5" /> View
                        </Link>
                        <DeleteForm
                          action={deleteArticle}
                          id={article.id}
                          message={`Delete “${article.title}”? This cannot be undone.`}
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
          icon={Newspaper}
          title="No articles yet"
          description="Write your first insight on export documentation, trade or real estate."
          action={
            <Link
              href="/admin/articles/new"
              className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy"
            >
              <Plus className="h-4 w-4" /> New article
            </Link>
          }
        />
      )}
    </>
  );
}
