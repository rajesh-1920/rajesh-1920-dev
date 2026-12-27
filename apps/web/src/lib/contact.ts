export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Escapes HTML special characters for safe inclusion in transactional email markup.
 */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Validates and trims contact form fields, returning either an error message or sanitized payload.
 */
export function validateContactForm(
  raw: Partial<Record<keyof ContactPayload, unknown>>,
): { ok: true; data: ContactPayload } | { ok: false; error: string } {
  const name = typeof raw.name === "string" ? raw.name.trim() : "";
  const email = typeof raw.email === "string" ? raw.email.trim() : "";
  const subject = typeof raw.subject === "string" ? raw.subject.trim() : "";
  const message = typeof raw.message === "string" ? raw.message.trim() : "";

  if (!name || !email || !subject || !message) {
    return { ok: false, error: "All fields are required." };
  }
  if (name.length > 120 || email.length > 254 || subject.length > 200) {
    return {
      ok: false,
      error: "One or more fields exceed the maximum allowed length.",
    };
  }
  if (!EMAIL_PATTERN.test(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  if (message.length < 10) {
    return { ok: false, error: "Message must be at least 10 characters." };
  }
  if (message.length > 5000) {
    return { ok: false, error: "Message must be 5,000 characters or fewer." };
  }

  return { ok: true, data: { name, email, subject, message } };
}

/**
 * Builds a pre-filled `mailto:` fallback URI for static exports or unconfigured SMTP.
 */
export function buildMailtoHref(
  destinationEmail: string,
  payload: ContactPayload,
): string {
  const body = `From: ${payload.name} <${payload.email}>\nSubject: ${payload.subject}\n\n${payload.message}\n`;
  return `mailto:${destinationEmail}?subject=${encodeURIComponent(
    `[Portfolio] ${payload.subject}`,
  )}&body=${encodeURIComponent(body)}`;
}
