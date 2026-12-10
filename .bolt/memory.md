# Project memory

## Product intent & audience

- Personal wellness brand website for an independent wellness professional in India (assistant used the placeholder name "Krupa" for the logo; user has not confirmed the real name).
- Goals: professional online presence, general wellness education, WhatsApp-based contact, and enquiry collection via a form.
- Audience: Indian visitors, likely mobile-first; prefers content in Gujarati, Hindi, or English.
- Explicitly not an ecommerce site; no Herbalife branding, no medical claims, no invented testimonials/results/credentials.

## Brand personality & voice

- Premium, elegant, natural, warm, welcoming, trustworthy.
- Educational tone kept simple and claim-free ("not medical advice" disclaimer in footer).

## Visual design & UX direction

- Palette: sage green, dark forest green, warm cream, white.
- Serif headings with generous whitespace; botanical/lifestyle photography (hero: sunrise meditation).
- Single-page layout: nav → hero → about → wellness awareness cards → enquiry form → contact → footer.
- Subtle scroll-in animations, smooth scrolling; sticky header with WhatsApp CTA; mobile slide-down menu.
- Five photo cards for education topics (nutrition, hydration, habits, activity, self-care).
- Language switcher (EN / ગુજ / हिं) in header; choice persisted; form validation errors localize too.

## Decisions, constraints & rationale

- Static site: `index.html`, `style.css`, `script.js`, `README.md`; vanilla JS only, no backend or database.
- `script.js` loaded as a native module so the bundler includes it in production builds (was flagged as classic script otherwise).
- Form submits by opening WhatsApp with an encoded, pre-filled message; configurable placeholder number `91XXXXXXXXXX` (kept in links and at top of script for easy editing).
- Language data lives in JS translations object; form errors translated per selected language.
- All personal details (phone, social links, about photo, name) are clearly marked placeholders documented in README.
- Semantic HTML, accessible forms, SEO title/description; nothing published automatically.

## Open questions & assumptions

- Mother's/wellness professional's actual name and real photograph not yet provided.
- Real WhatsApp number, Instagram, and Facebook URLs are placeholders.
- Language preference persistence method and exact Gujarati translations unverified by the user.
- Hosting/publishing approach not yet discussed (site intentionally not published).