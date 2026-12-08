"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FieldError, Input, Label, Select, Textarea } from "./field";
import { enquiryTypes } from "@/lib/site";

type FormKind = "contact" | "export" | "property";

type Status = "idle" | "submitting" | "success" | "error";

export function EnquiryForm({
  kind = "contact",
  propertyId,
  propertyLabel,
  projectId,
  projectLabel,
  compact = false,
  defaultType,
  defaultMessage,
}: {
  kind?: FormKind;
  propertyId?: number;
  propertyLabel?: string;
  projectId?: number;
  projectLabel?: string;
  compact?: boolean;
  defaultType?: string;
  defaultMessage?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [values, setValues] = useState({
    fullName: "",
    businessName: "",
    email: "",
    phone: "",
    product: "",
    destinationCountry: "",
    nepcRegistered: "not-sure",
    type: defaultType ?? "general",
    message: defaultMessage ?? "",
    additionalInfo: "",
  });

  const update = (key: keyof typeof values) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setValues((prev) => ({ ...prev, [key]: e.target.value }));
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrors({});
    setMessage("");

    const formEl = e.currentTarget;
    const honeypot =
      (formEl.elements.namedItem("company_website") as HTMLInputElement | null)
        ?.value ?? "";

    const payload: Record<string, unknown> = {
      form: kind,
      fullName: values.fullName,
      email: values.email,
      phone: values.phone,
      company_website: honeypot,
    };

    if (kind === "export") {
      payload.businessName = values.businessName;
      payload.product = values.product;
      payload.destinationCountry = values.destinationCountry;
      payload.nepcRegistered = values.nepcRegistered;
      payload.message = values.additionalInfo;
    } else if (kind === "property") {
      payload.type = defaultType ?? "property";
      payload.propertyId = propertyId;
      if (projectId) payload.projectId = projectId;
      payload.message = values.message;
    } else {
      payload.type = values.type;
      payload.message = values.message;
      if (propertyId) payload.propertyId = propertyId;
      if (projectId) payload.projectId = projectId;
    }

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        errors?: Record<string, string[]>;
      };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setMessage(
          data.message ??
            "We could not submit your enquiry. Please try again or contact us directly.",
        );
        if (data.errors) {
          const flat: Record<string, string[]> = {};
          for (const [key, value] of Object.entries(data.errors)) {
            flat[key] = Array.isArray(value) ? value : [String(value)];
          }
          setErrors(flat);
        }
        return;
      }

      setStatus("success");
      setMessage(
        "Thank you — your enquiry has been received. A member of our team will be in touch shortly.",
      );
      formEl.reset();
      setValues((prev) => ({
        ...prev,
        fullName: "",
        businessName: "",
        email: "",
        phone: "",
        product: "",
        destinationCountry: "",
        message: "",
        additionalInfo: "",
      }));
    } catch {
      setStatus("error");
      setMessage(
        "A network error occurred. Please check your connection and try again.",
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-xl2 border border-emerald-200 bg-emerald-50 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
        <h3 className="mt-4 font-display text-xl text-navy">
          Enquiry received
        </h3>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink/70">
          {message}
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setMessage("");
          }}
          className="mt-6 text-sm font-semibold text-brand-blue underline-offset-4 hover:underline"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      {propertyLabel ? (
        <div className="border border-line bg-mist px-4 py-3 text-sm">
          <span className="text-ink/60">Enquiring about: </span>
          <span className="font-semibold text-navy">{propertyLabel}</span>
        </div>
      ) : null}
      {projectLabel ? (
        <div className="border border-line bg-mist px-4 py-3 text-sm">
          <span className="text-ink/60">Project: </span>
          <span className="font-semibold text-navy">{projectLabel}</span>
        </div>
      ) : null}

      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor={`company_website_${kind}`}>Company website</label>
        <input
          id={`company_website_${kind}`}
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className={compact ? "space-y-4" : "grid gap-4 sm:grid-cols-2"}>
        <div>
          <Label htmlFor={`fullName_${kind}`} required>
            Full name
          </Label>
          <Input
            id={`fullName_${kind}`}
            name="fullName"
            value={values.fullName}
            onChange={update("fullName")}
            placeholder="Your full name"
            autoComplete="name"
            required
          />
          <FieldError message={errors.fullName?.[0]} />
        </div>
        <div>
          <Label htmlFor={`email_${kind}`} required>
            Email address
          </Label>
          <Input
            id={`email_${kind}`}
            name="email"
            type="email"
            value={values.email}
            onChange={update("email")}
            placeholder="you@example.com"
            autoComplete="email"
            required
          />
          <FieldError message={errors.email?.[0]} />
        </div>
        <div>
          <Label htmlFor={`phone_${kind}`} required>
            Phone number
          </Label>
          <Input
            id={`phone_${kind}`}
            name="phone"
            type="tel"
            value={values.phone}
            onChange={update("phone")}
            placeholder="+234..."
            autoComplete="tel"
            required
          />
          <FieldError message={errors.phone?.[0]} />
        </div>

        {kind === "contact" ? (
          <div>
            <Label htmlFor={`type_${kind}`} required>
              Enquiry type
            </Label>
            <Select
              id={`type_${kind}`}
              name="type"
              value={values.type}
              onChange={update("type")}
            >
              {enquiryTypes.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </Select>
            <FieldError message={errors.type?.[0]} />
          </div>
        ) : null}

        {kind === "export" ? (
          <>
            <div>
              <Label htmlFor={`businessName_${kind}`}>Business name</Label>
              <Input
                id={`businessName_${kind}`}
                name="businessName"
                value={values.businessName}
                onChange={update("businessName")}
                placeholder="Company or business name"
                autoComplete="organization"
              />
              <FieldError message={errors.businessName?.[0]} />
            </div>
            <div>
              <Label htmlFor={`product_${kind}`} required>
                Product intended for export
              </Label>
              <Input
                id={`product_${kind}`}
                name="product"
                value={values.product}
                onChange={update("product")}
                placeholder="e.g. Sesame seeds, processed foods"
                required
              />
              <FieldError message={errors.product?.[0]} />
            </div>
            <div>
              <Label htmlFor={`destination_${kind}`} required>
                Destination country
              </Label>
              <Input
                id={`destination_${kind}`}
                name="destinationCountry"
                value={values.destinationCountry}
                onChange={update("destinationCountry")}
                placeholder="e.g. United Kingdom"
                required
              />
              <FieldError message={errors.destinationCountry?.[0]} />
            </div>
            <div>
              <Label htmlFor={`nepc_${kind}`} required>
                Existing NEPC registration?
              </Label>
              <Select
                id={`nepc_${kind}`}
                name="nepcRegistered"
                value={values.nepcRegistered}
                onChange={update("nepcRegistered")}
              >
                <option value="yes">Yes</option>
                <option value="no">No</option>
                <option value="not-sure">Not sure</option>
              </Select>
            </div>
          </>
        ) : null}
      </div>

      {kind === "export" ? (
        <div>
          <Label htmlFor={`additional_${kind}`}>Additional information</Label>
          <Textarea
            id={`additional_${kind}`}
            name="additionalInfo"
            value={values.additionalInfo}
            onChange={update("additionalInfo")}
            placeholder="Tell us anything else that may help us assist you."
          />
          <FieldError message={errors.message?.[0]} />
        </div>
      ) : (
        <div>
          <Label htmlFor={`message_${kind}`} required={kind === "contact"}>
            {kind === "property" ? "Your message" : "Message"}
          </Label>
          <Textarea
            id={`message_${kind}`}
            name="message"
            value={values.message}
            onChange={update("message")}
            placeholder={
              kind === "property"
                ? "I'd like more information about this property."
                : "How can we help you?"
            }
            required={kind === "contact" || kind === "property"}
          />
          <FieldError message={errors.message?.[0]} />
        </div>
      )}

      {status === "error" ? (
        <div className="flex items-start gap-2.5 border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{message}</span>
        </div>
      ) : null}

      <p className="text-xs leading-relaxed text-ink/50">
        By submitting this form you consent to Planet Synergy Homes contacting
        you about your enquiry. We do not share your details with third parties.
      </p>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        disabled={status === "submitting"}
        className="w-full sm:w-auto"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending…
          </>
        ) : (
          <>
            <Send className="h-4 w-4" /> Submit enquiry
          </>
        )}
      </Button>
    </form>
  );
}
