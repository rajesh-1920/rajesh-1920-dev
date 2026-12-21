import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

import { site } from "@/data/site";

interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function validateForm(data: Partial<ContactForm>): string | null {
  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const subject = typeof data.subject === "string" ? data.subject.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";

  if (!name || !email || !subject || !message) {
    return "All fields are required.";
  }
  if (name.length > 120 || email.length > 254 || subject.length > 200) {
    return "One or more fields exceed the maximum allowed length.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return "Please enter a valid email address.";
  }
  if (message.length < 10) {
    return "Message must be at least 10 characters.";
  }
  if (message.length > 5000) {
    return "Message must be 5,000 characters or fewer.";
  }
  return null;
}

export async function POST(request: NextRequest) {
  try {
    const raw = (await request.json()) as Partial<ContactForm>;
    const error = validateForm(raw);
    if (error) {
      return NextResponse.json({ error }, { status: 400 });
    }

    const name = raw.name!.trim();
    const email = raw.email!.trim();
    const subject = raw.subject!.trim();
    const message = raw.message!.trim();
    const destinationEmail = process.env.CONTACT_TO_EMAIL || site.email;

    const mailtoBody = `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}\n`;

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
          text: mailtoBody,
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
        mailto: `mailto:${destinationEmail}?subject=${encodeURIComponent(
          `[Portfolio] ${subject}`,
        )}&body=${encodeURIComponent(mailtoBody)}`,
      },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to send message. Please try again." },
      { status: 500 },
    );
  }
}
