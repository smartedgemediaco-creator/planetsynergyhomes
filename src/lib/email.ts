const RESEND_ENDPOINT = "https://api.resend.com/emails";

type SendEmailInput = {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
};

async function sendEmail({ to, subject, html, replyTo }: SendEmailInput) {
  const apiKey = process.env.EMAIL_PROVIDER_API_KEY;
  const from =
    process.env.EMAIL_FROM ?? "Planet Synergy Homes <no-reply@planetsynergy.ng>";
  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[email] skipped (no provider configured): ${subject} → ${to}`);
    }
    return { ok: false, skipped: true };
  }

  try {
    const res = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject,
        html,
        ...(replyTo ? { reply_to: replyTo } : {}),
      }),
    });
    if (!res.ok) {
      const text = await res.text();
      console.error("[email] provider error", res.status, text);
      return { ok: false };
    }
    return { ok: true };
  } catch (error) {
    console.error("[email] failed", (error as Error).message);
    return { ok: false };
  }
}

export type EnquiryEmailPayload = {
  fullName: string;
  email: string;
  phone: string;
  type: string;
  businessName?: string | null;
  product?: string | null;
  destinationCountry?: string | null;
  nepcRegistered?: string | null;
  message?: string | null;
  propertyTitle?: string | null;
  projectName?: string | null;
};

function row(label: string, value?: string | null) {
  if (!value) return "";
  return `<tr><td style="padding:6px 12px 6px 0;color:#6b7280;font-size:13px;vertical-align:top">${label}</td><td style="padding:6px 0;color:#111827;font-size:14px">${value}</td></tr>`;
}

export async function sendEnquiryNotifications(payload: EnquiryEmailPayload) {
  const notifyTo = process.env.EMAIL_NOTIFY_TO;
  const rows = [
    row("Name", payload.fullName),
    row("Business", payload.businessName),
    row("Email", payload.email),
    row("Phone", payload.phone),
    row("Category", payload.type),
    row("Product", payload.product),
    row("Destination", payload.destinationCountry),
    row("NEPC registration", payload.nepcRegistered),
    row("Property", payload.propertyTitle),
    row("Project", payload.projectName),
    row("Message", payload.message),
  ].join("");

  const tasks: Promise<unknown>[] = [];

  if (notifyTo) {
    tasks.push(
      sendEmail({
        to: notifyTo,
        replyTo: payload.email,
        subject: `New ${payload.type} enquiry from ${payload.fullName}`,
        html: `<div style="font-family:Segoe UI,Arial,sans-serif;max-width:600px;margin:0 auto">
          <h2 style="color:#071b3a;font-size:20px">New website enquiry</h2>
          <p style="color:#374151;font-size:14px">A new enquiry was submitted through the Planet Synergy Homes website.</p>
          <table style="border-collapse:collapse;width:100%">${rows}</table>
        </div>`,
      }),
    );
  }

  tasks.push(
    sendEmail({
      to: payload.email,
      subject: "We've received your enquiry — Planet Synergy Homes",
      html: `<div style="font-family:Segoe UI,Arial,sans-serif;max-width:600px;margin:0 auto">
        <h2 style="color:#071b3a;font-size:20px">Thank you, ${payload.fullName}</h2>
        <p style="color:#374151;font-size:14px;line-height:1.6">We've received your enquiry and a member of our team will be in touch. If your matter is urgent, please reach out to us directly.</p>
        <p style="color:#374151;font-size:14px;line-height:1.6">Planet Synergy Homes<br/>Building Opportunities. Creating Possibilities.</p>
      </div>`,
    }),
  );

  await Promise.allSettled(tasks);
}
