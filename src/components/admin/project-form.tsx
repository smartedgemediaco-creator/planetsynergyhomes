"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import { AlertCircle, Loader2, Save } from "lucide-react";
import { saveProject } from "@/app/admin/(dashboard)/projects/actions";
import type { FormState } from "@/app/admin/(dashboard)/properties/actions";
import { FieldError, Input, Label, Select, Textarea } from "@/components/forms/field";
import { projectStatuses } from "@/lib/site";
import { slugify } from "@/lib/utils";

export type ProjectFormValues = {
  id?: number;
  name: string;
  slug: string;
  location: string;
  status: string;
  overview: string;
  description: string;
  features: string[];
  facilities: string[];
  propertyTypes: string[];
  images: string[];
  featured: boolean;
  published: boolean;
};

const empty: ProjectFormValues = {
  name: "",
  slug: "",
  location: "",
  status: "upcoming",
  overview: "",
  description: "",
  features: [],
  facilities: [],
  propertyTypes: [],
  images: [],
  featured: false,
  published: true,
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
          <Save className="h-4 w-4" /> Save project
        </>
      )}
    </button>
  );
}

export function ProjectForm({ values = empty }: { values?: ProjectFormValues }) {
  const [state, formAction] = useActionState<FormState, FormData>(
    saveProject,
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
          Project information
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Label htmlFor="name" required>
              Project name
            </Label>
            <Input
              id="name"
              name="name"
              defaultValue={values.name}
              onChange={(e) => {
                if (!values.id) setSlug(slugify(e.target.value));
              }}
              placeholder="e.g. Planet Synergy Gardens"
              required
            />
            <FieldError message={state.fieldErrors?.name?.[0]} />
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
              Public URL: /projects/{slug || "your-slug"}
            </p>
            <FieldError message={state.fieldErrors?.slug?.[0]} />
          </div>
          <div>
            <Label htmlFor="location" required>
              Location
            </Label>
            <Input
              id="location"
              name="location"
              defaultValue={values.location}
              placeholder="City, State"
              required
            />
            <FieldError message={state.fieldErrors?.location?.[0]} />
          </div>
          <div>
            <Label htmlFor="status" required>
              Development status
            </Label>
            <Select id="status" name="status" defaultValue={values.status}>
              {projectStatuses.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </Select>
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="overview">Overview (short summary)</Label>
            <Textarea
              id="overview"
              name="overview"
              defaultValue={values.overview}
              placeholder="A short summary shown at the top of the project page."
              className="min-h-20"
            />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="description">Full description</Label>
            <Textarea
              id="description"
              name="description"
              defaultValue={values.description}
              placeholder="Describe the development, its concept, location and status."
              className="min-h-40"
            />
          </div>
        </div>
      </div>

      <div className="rounded-xl2 border border-line bg-white p-6">
        <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
          Features, facilities & property types
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="features">Project features (one per line)</Label>
            <Textarea
              id="features"
              name="features"
              defaultValue={values.features.join("\n")}
              placeholder={"Gated community\nLandscaped environment"}
              className="min-h-28"
            />
          </div>
          <div>
            <Label htmlFor="facilities">
              Facilities & infrastructure (one per line)
            </Label>
            <Textarea
              id="facilities"
              name="facilities"
              defaultValue={values.facilities.join("\n")}
              placeholder={"Tarred roads\nDrainage\nStreet lighting"}
              className="min-h-28"
            />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="propertyTypes">
              Available property types (one per line)
            </Label>
            <Textarea
              id="propertyTypes"
              name="propertyTypes"
              defaultValue={values.propertyTypes.join("\n")}
              placeholder={"Residential plots\n3-Bedroom terrace houses\n4-Bedroom detached houses"}
              className="min-h-24"
            />
          </div>
        </div>
      </div>

      <div className="rounded-xl2 border border-line bg-white p-6">
        <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
          Project gallery
        </h2>
        <p className="mt-1 text-xs text-ink/50">
          Add image URLs, one per line. The first image is used as the cover.
        </p>
        <div className="mt-4">
          <Textarea
            id="images"
            name="images"
            defaultValue={values.images.join("\n")}
            placeholder={"https://example.com/estate-gate.jpg\nhttps://example.com/estate-road.jpg"}
            className="min-h-28 font-mono text-xs"
          />
        </div>
      </div>

      <div className="rounded-xl2 border border-line bg-white p-6">
        <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
          Visibility
        </h2>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:gap-8">
          <label className="flex items-center gap-2.5 text-sm text-ink/70">
            <input
              type="checkbox"
              name="published"
              defaultChecked={values.published}
              className="h-4 w-4 rounded border-line text-brand-blue focus:ring-brand-blue"
            />
            Published (visible on the website)
          </label>
          <label className="flex items-center gap-2.5 text-sm text-ink/70">
            <input
              type="checkbox"
              name="featured"
              defaultChecked={values.featured}
              className="h-4 w-4 rounded border-line text-brand-blue focus:ring-brand-blue"
            />
            Featured on the homepage
          </label>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <SaveButton />
        <Link
          href="/admin/projects"
          className="rounded-full border border-line bg-white px-6 py-3 text-sm font-semibold text-navy transition-colors hover:border-brand-blue"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
