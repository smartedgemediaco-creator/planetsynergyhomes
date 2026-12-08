"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import { AlertCircle, Loader2, Save } from "lucide-react";
import { saveArticle } from "@/app/admin/(dashboard)/articles/actions";
import type { FormState } from "@/app/admin/(dashboard)/properties/actions";
import { FieldError, Input, Label, Select, Textarea } from "@/components/forms/field";
import { articleCategories } from "@/lib/site";
import { slugify } from "@/lib/utils";

export type ArticleFormValues = {
  id?: number;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: string;
  published: boolean;
};

const empty: ArticleFormValues = {
  title: "",
  slug: "",
  category: articleCategories[0],
  excerpt: "",
  content: "",
  coverImage: "",
  author: "Planet Synergy Homes",
  published: false,
};

function SaveButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy disabled:opacity-60"
    >
      {pending ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" /> Saving…
        </>
      ) : (
        <>
          <Save className="h-4 w-4" /> Save article
        </>
      )}
    </button>
  );
}

export function ArticleForm({ values = empty }: { values?: ArticleFormValues }) {
  const [state, formAction] = useActionState<FormState, FormData>(
    saveArticle,
    {},
  );
  const [slug, setSlug] = useState(values.slug);

  return (
    <form action={formAction} className="space-y-6">
      {values.id ? <input type="hidden" name="id" value={values.id} /> : null}

      {state.error ? (
        <div className="flex items-start gap-2.5 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{state.error}</span>
        </div>
      ) : null}

      <div className="rounded-xl2 border border-line bg-white p-6">
        <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
          Article details
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Label htmlFor="title" required>
              Title
            </Label>
            <Input
              id="title"
              name="title"
              defaultValue={values.title}
              onChange={(e) => {
                if (!values.id) setSlug(slugify(e.target.value));
              }}
              required
            />
            <FieldError message={state.fieldErrors?.title?.[0]} />
          </div>
          <div>
            <Label htmlFor="slug" required>
              URL slug
            </Label>
            <Input
              id="slug"
              name="slug"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              required
            />
            <p className="mt-1 text-xs text-ink/45">
              Public URL: /insights/{slug || "your-slug"}
            </p>
            <FieldError message={state.fieldErrors?.slug?.[0]} />
          </div>
          <div>
            <Label htmlFor="category" required>
              Category
            </Label>
            <Select id="category" name="category" defaultValue={values.category}>
              {articleCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="author">Author</Label>
            <Input id="author" name="author" defaultValue={values.author} />
          </div>
          <div>
            <Label htmlFor="coverImage">Cover image URL</Label>
            <Input
              id="coverImage"
              name="coverImage"
              defaultValue={values.coverImage}
              placeholder="https://example.com/cover.jpg"
            />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="excerpt">Excerpt (short summary)</Label>
            <Textarea
              id="excerpt"
              name="excerpt"
              defaultValue={values.excerpt}
              className="min-h-20"
            />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="content">Content</Label>
            <Textarea
              id="content"
              name="content"
              defaultValue={values.content}
              placeholder={"Write your article here.\n\nUse blank lines to separate paragraphs. Start a line with ## for a heading or - for a list item."}
              className="min-h-72 font-mono text-xs"
            />
            <p className="mt-1.5 text-xs text-ink/45">
              Blank line = new paragraph. <code>## Heading</code> = heading.{" "}
              <code>- item</code> = bullet list. <code>&gt; text</code> = quote.
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-xl2 border border-line bg-white p-6">
        <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
          Visibility
        </h2>
        <label className="mt-4 flex items-center gap-2.5 text-sm text-ink/70">
          <input
            type="checkbox"
            name="published"
            defaultChecked={values.published}
            className="h-4 w-4 rounded border-line text-brand-blue focus:ring-brand-blue"
          />
          Published (visible on the Insights page)
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <SaveButton />
        <Link
          href="/admin/articles"
          className="rounded-full border border-line bg-white px-6 py-3 text-sm font-semibold text-navy transition-colors hover:border-brand-blue"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
