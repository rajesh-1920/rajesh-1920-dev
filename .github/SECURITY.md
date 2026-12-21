# Security

## Scope

This is a statically prerendered portfolio site with no database and no authentication. No secrets or credentials are stored in the repository.

- `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_BASE_PATH` are public by design (see `.env.example`). Anything prefixed with `NEXT_PUBLIC_` is baked into the client bundle and must never hold a secret.
- On Vercel, the optional `/api/contact` serverless route can send email using server-only environment variables (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_SECURE`, `CONTACT_TO_EMAIL`). When SMTP is not configured, it returns a `mailto:` fallback link.

## Reporting a vulnerability

Open a GitHub issue (do not include secrets or personal data), or contact the owner via the email address on the profile. Response target: 7 days.
