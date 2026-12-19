# Backlog

## Contact form
The component exists (`src/components/ci/ContactForm.tsx`) but the Contact section only shows it when
`VITE_CONTACT_ENDPOINT` is set at build time. Until then the section shows the email, LinkedIn and GitHub links only.

To enable: create a form at formspree.io (or any service that accepts a form POST), then set the URL as
- the GitHub repo variable `VITE_CONTACT_ENDPOINT` (Settings > Secrets and variables > Actions > Variables), and
- `web/.env.local` for local testing.
