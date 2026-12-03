import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";
import { BRAND } from "@/data/portfolio";

function normalizeIndianPhone(raw: string): string | null {
  let v = raw.replace(/[\s\-]/g, "");
  if (v.startsWith("+91")) v = v.slice(3);
  else if (v.startsWith("91") && v.length === 12) v = v.slice(2);
  if (!/^\d{10}$/.test(v)) return null;
  if (!/^[6-9]/.test(v)) return null;
  if (/^(\d)\1{9}$/.test(v)) return null;
  return v;
}

const ContactSubmissionCreate = z.object({
  name: z.string().min(1).max(120),
  email: z
    .string()
    .min(3)
    .max(200)
    .refine((v) => v.includes("@") && v.split("@").pop()!.includes("."), {
      message: "Invalid email address",
    }),
  phone: z
    .string()
    .max(20)
    .refine((v) => normalizeIndianPhone(v) !== null, {
      message: "Please enter a valid 10-digit Indian mobile number.",
    })
    .transform((v) => normalizeIndianPhone(v) as string),
  company: z.string().max(160).optional().nullable(),
  budget: z.string().max(60).optional().nullable(),
  project_type: z.string().max(80).optional().nullable(),
  timeline: z.string().max(60).optional().nullable(),
  message: z.string().min(5).max(4000),
});

const FROM_ADDRESS = "Udhaya Kumar SK <noreply@udhayakumarsk.in>";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmailHtml(data: z.infer<typeof ContactSubmissionCreate>, detailRows: [string, string | null | undefined][]) {
  const row = (label: string, valueHtml: string) => `
              <tr>
                <td style="padding:10px 0;border-bottom:1px solid #edeef2;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:13px;color:#6b7280;width:120px;vertical-align:top;">${label}</td>
                <td style="padding:10px 0;border-bottom:1px solid #edeef2;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:14px;color:#111827;vertical-align:top;">${valueHtml}</td>
              </tr>`;

  const detailRowsHtml = detailRows
    .map(([label, v]) => row(escapeHtml(label), escapeHtml(v as string)))
    .join("");

  const messageHtml = escapeHtml(data.message).replace(/\n/g, "<br/>");

  return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  </head>
  <body style="margin:0;padding:0;background-color:#f3f4f6;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f3f4f6;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background-color:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;">
            <tr>
              <td style="height:4px;background:linear-gradient(90deg,#6366f1,#06b6d4);font-size:0;line-height:0;">&nbsp;</td>
            </tr>
            <tr>
              <td style="padding:28px 32px 0 32px;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;">
                <div style="font-size:13px;letter-spacing:0.08em;text-transform:uppercase;color:#6366f1;font-weight:600;">Portfolio Enquiry</div>
                <div style="margin-top:6px;font-size:20px;font-weight:600;color:#111827;">New message from ${escapeHtml(data.name)}</div>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 32px 4px 32px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                  ${row("Name", escapeHtml(data.name))}
                  ${row("Email", `<a href="mailto:${escapeHtml(data.email)}" style="color:#4f46e5;text-decoration:none;">${escapeHtml(data.email)}</a>`)}
                  ${detailRowsHtml}
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 32px 28px 32px;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;">
                <div style="font-size:13px;color:#6b7280;margin-bottom:8px;">Message</div>
                <div style="background-color:#f9fafb;border:1px solid #edeef2;border-radius:8px;padding:16px;font-size:14px;line-height:1.6;color:#111827;">${messageHtml}</div>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 32px;background-color:#fafafa;border-top:1px solid #edeef2;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:12px;color:#9ca3af;">
                Sent from the contact form at udhayakumarsk.in &middot; Reply-to is set to the sender's email above.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

async function sendEnquiryEmail(data: z.infer<typeof ContactSubmissionCreate>) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL || BRAND.email;
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not set. Copy .env.local.example to .env.local and fill it in.");
  }

  const resend = new Resend(apiKey);

  const details: [string, string | null | undefined][] = [
    ["Phone / WhatsApp", data.phone],
    ["Company", data.company],
    ["Project type", data.project_type],
    ["Budget", data.budget],
    ["Timeline", data.timeline],
  ];
  const detailRows = details.filter(([, v]) => v);

  const text = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    ...detailRows.map(([label, v]) => `${label}: ${v}`),
    "",
    "Message:",
    data.message,
  ].join("\n");

  const html = buildEmailHtml(data, detailRows);

  const { error } = await resend.emails.send({
    from: FROM_ADDRESS,
    to,
    replyTo: data.email,
    subject: `New portfolio enquiry from ${data.name}`,
    text,
    html,
  });

  if (error) {
    throw new Error(error.message || "Resend failed to send the email.");
  }
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const parsed = ContactSubmissionCreate.safeParse(body);

  if (!parsed.success) {
    const detail = parsed.error.issues[0]?.message || "Invalid submission";
    return NextResponse.json({ detail }, { status: 422 });
  }

  try {
    await sendEnquiryEmail(parsed.data);
  } catch (err) {
    console.error("Failed to send contact enquiry email:", err);
    return NextResponse.json(
      { detail: "Something went wrong. Please email me directly." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
