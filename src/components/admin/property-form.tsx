"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import { AlertCircle, Loader2, Save } from "lucide-react";
import { saveProperty, type FormState } from "@/app/admin/(dashboard)/properties/actions";
import { FieldError, Input, Label, Select, Textarea } from "@/components/forms/field";
import { propertyStatuses, propertyTypes } from "@/lib/site";
import { slugify } from "@/lib/utils";

export type PropertyFormValues = {
  id?: number;
  title: string;
  slug: string;
  type: string;
  status: string;
  location: string;
  price: string;
  priceOnRequest: boolean;
  description: string;
  features: string[];
  images: string[];
  featured: boolean;
  published: boolean;
};

const empty: PropertyFormValues = {
  title: "",
  slug: "",
  type: "land",
  status: "available",
  location: "",
  price: "",
  priceOnRequest: false,
  description: "",
  features: [],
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
          <Save className="h-4 w-4" /> Save property
        </>
      )}
    </button>
  );
}

export function PropertyForm({
  values = empty,
}: {
  values?: PropertyFormValues;
}) {
  const [state, formAction] = useActionState<FormState, FormData>(
    saveProperty,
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
          Basic information
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Label htmlFor="title" required>
              Property title
            </Label>
            <Input
              id="title"
              name="title"
              defaultValue={values.title}
              onChange={(e) => {
                if (!values.id) setSlug(slugify(e.target.value));
              }}
              placeholder="e.g. 3-Bedroom Detached Home, Nigeria"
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
              placeholder="3-bedroom-detached-home-lekki"
              required
            />
            <p className="mt-1 text-xs text-ink/45">
              Public URL: /real-estate/{slug || "your-slug"}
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
            <Label htmlFor="type" required>
              Property type
            </Label>
            <Select id="type" name="type" defaultValue={values.type}>
              {propertyTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="status" required>
              Availability status
            </Label>
            <Select id="status" name="status" defaultValue={values.status}>
              {propertyStatuses.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="price">Price (NGN)</Label>
            <Input
              id="price"
              name="price"
              type="number"
              defaultValue={values.price}
              placeholder="e.g. 45000000"
            />
            <FieldError message={state.fieldErrors?.price?.[0]} />
          </div>
          <label className="flex items-center gap-2.5 self-end pb-3 text-sm text-ink/70">
            <input
              type="checkbox"
              name="priceOnRequest"
              defaultChecked={values.priceOnRequest}
              className="h-4 w-4 rounded border-line text-brand-blue focus:ring-brand-blue"
            />
            Show as “Price on request”
          </label>
        </div>
      </div>

      <div className="rounded-xl2 border border-line bg-white p-6">
        <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
          Description & features
        </h2>
        <div className="mt-5 space-y-4">
          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              name="description"
              defaultValue={values.description}
              placeholder="Describe the property, its location and what makes it a good opportunity."
              className="min-h-40"
            />
            <FieldError message={state.fieldErrors?.description?.[0]} />
          </div>
          <div>
            <Label htmlFor="features">Features (one per line)</Label>
            <Textarea
              id="features"
              name="features"
              defaultValue={values.features.join("\n")}
              placeholder={"Tarred road access\nC of O\nFenced & gated"}
              className="min-h-28"
            />
          </div>
        </div>
      </div>

      <div className="rounded-xl2 border border-line bg-white p-6">
        <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
          Photographs
        </h2>
        <p className="mt-1 text-xs text-ink/50">
          Add image URLs, one per line. The first image is used as the cover.
        </p>
        <div className="mt-4">
          <Textarea
            id="images"
            name="images"
            defaultValue={values.images.join("\n")}
            placeholder={"https://example.com/property-front.jpg\nhttps://example.com/property-interior.jpg"}
            className="min-h-28 font-mono text-xs"
          />
        </div>
        {values.images.length ? (
          <div className="mt-3 flex flex-wrap gap-2">
            {values.images.slice(0, 4).map((url) => (
              <span
                key={url}
                className="max-w-[16rem] truncate rounded-full bg-mist px-3 py-1 text-[0.68rem] text-ink/50"
              >
                {url}
              </span>
            ))}
          </div>
        ) : null}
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
          href="/admin/properties"
          className="rounded-full border border-line bg-white px-6 py-3 text-sm font-semibold text-navy transition-colors hover:border-brand-blue"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
