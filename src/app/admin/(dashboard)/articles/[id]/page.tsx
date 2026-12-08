import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/admin-ui";
import { ArticleForm } from "@/components/admin/article-form";
import { getArticleById } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function EditArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const articleId = Number(id);
  if (!Number.isFinite(articleId)) notFound();
  const article = await getArticleById(articleId);
  if (!article) notFound();

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <Link
          href="/admin/articles"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink/50 hover:text-brand-blue"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to insights
        </Link>
        <Link
          href={`/insights/${article.slug}`}
          target="_blank"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue hover:text-navy"
        >
          View on site <ExternalLink className="h-3.5 w-3.5" />
        </Link>
      </div>
      <AdminPageHeader title="Edit article" description={article.title} />
      <ArticleForm
        values={{
          id: article.id,
          title: article.title,
          slug: article.slug,
          category: article.category,
          excerpt: article.excerpt,
          content: article.content,
          coverImage: article.coverImage ?? "",
          author: article.author,
          published: article.published,
        }}
      />
    </>
  );
}
