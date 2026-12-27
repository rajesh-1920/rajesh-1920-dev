import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

import { site } from "@/data/site";
import { buildMailtoHref, escapeHtml, validateContactForm } from "@/lib/contact";

export async function POST(request: NextRequest) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const result = validateContactForm(raw as Record<string, unknown>);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  const { name, email, subject, message } = result.data;
  const destinationEmail = process.env.CONTACT_TO_EMAIL || site.email;
  const mailto = buildMailtoHref(destinationEmail, result.data);
  const plainBody = `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}\n`;

  const smtpConfigured =
    process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS;

  if (smtpConfigured) {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
        to: destinationEmail,
        replyTo: email,
        subject: `[Portfolio] ${subject}`,
        text: plainBody,
        html: `<p><strong>From:</strong> ${escapeHtml(name)} (${escapeHtml(email)})</p><p><strong>Subject:</strong> ${escapeHtml(subject)}</p><p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>`,
      });
    } catch (smtpError) {
      console.error("SMTP send failed:", smtpError);
    }
  }

  return NextResponse.json(
    {
      success: true,
      message: "Message received.",
      mailto,
    },
    { status: 200 },
  );
}
