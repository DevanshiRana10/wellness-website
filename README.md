# Wellness with Krupa

A premium, mobile-first personal wellness website built with plain HTML, CSS and vanilla JavaScript. No frameworks, no backend, no database — nothing is stored anywhere.

## What's inside

| File | Purpose |
| --- | --- |
| `index.html` | All sections: navigation, hero, about, wellness awareness cards, contact + enquiry form, footer |
| `style.css` | Sage green / forest green / cream theme, responsive layout, animations |
| `script.js` | Language switcher (English / ગુજરાતી / हिन्दी), mobile menu, scroll animations, form validation + WhatsApp message |

## How the enquiry form works

Submitting the form **does not save anything**. It validates the fields, then opens WhatsApp with a pre-filled message containing the name, mobile number, preferred language, area of interest and message. The visitor just presses send in WhatsApp.

## Editing your personal details

Everything marked `XXXXXXXXXX`, `YOUR_...` or `[OWNER ...]` is a placeholder for you to replace:

1. **WhatsApp number** — in `script.js` (top of file, `WHATSAPP_NUMBER`, digits only, e.g. `919812345678`) **and** in the `wa.me` links in `index.html`.
2. **Owner name** — `OWNER_NAME` at the top of `script.js`, plus the brand text in `index.html` and in all three language blocks.
3. **Owner photograph** — replace the placeholder image URL in the About section with a personal photo.
4. **Instagram / Facebook** — replace `YOUR_INSTAGRAM` and `YOUR_FACEBOOK` in `index.html`.
5. **Intro text** — edit the About paragraphs directly in `index.html`, or in the `translations` object in `script.js` (the language switcher rewrites the text, so keep both in sync).

## Language switcher

The header has an EN / ગુજ / हिं selector. The visitor's choice is remembered in their browser. All page text, form labels and error messages are translated.

## Notes

- The wellness content is general education only and the footer carries a disclaimer that it is not medical advice.
- Photos are loaded from Pexels (free stock photography). Replace them with your own photos whenever you're ready.
- To view the site locally, run `npm run dev` and open the preview.
