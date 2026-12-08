import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/admin-ui";
import { ArticleForm } from "@/components/admin/article-form";

export const dynamic = "force-dynamic";

export default function NewArticlePage() {
  return (
    <>
      <Link
        href="/admin/articles"
        className="mb-4 inline-flex items-center gap-1.5 text-xs font-semibold text-ink/50 hover:text-brand-blue"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to insights
      </Link>
      <AdminPageHeader
        title="New article"
        description="Write a new insight article."
      />
      <ArticleForm />
    </>
  );
}
