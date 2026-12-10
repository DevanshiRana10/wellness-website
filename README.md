# Wellness with Vrunda

Personal wellness awareness website for **Wellness with Vrunda** — sharing simple everyday guidance on balanced nutrition, daily hydration, healthy lifestyle habits, physical activity, and self-care. Visitors can browse in **English**, **Gujarati (ગુજરાતી)**, or **Hindi (हिन्दी)** and submit enquiries that save to Google Sheets and open WhatsApp with a pre-filled message.

> **Note:** Content on this website is general wellness education only and is not medical advice.

---

## Technologies Used

- **HTML5** — semantic single-page structure (`index.html`)
- **CSS3** — custom properties, responsive grid/flex layouts, and scroll-reveal animations (`src/css/style.css`)
- **Vanilla JavaScript (ES Modules)** — multilingual switching, form validation, Google Sheets integration, and WhatsApp pre-fill (`src/js/script.js`)
- **Vite (`^5.4.2`)** — local development server and production bundler

---

## Folder Structure

```text
wellness-website/
├── .bolt/                 # Original Bolt.new project metadata and notes
├── public/
│   └── images/            # Static images placed here are served at /images/...
├── src/
│   ├── css/
│   │   └── style.css      # Website styling and responsive breakpoints
│   └── js/
│       └── script.js      # Translations, navigation, validation, Google Sheets & WhatsApp
├── .gitignore
├── index.html             # Main website entry page
├── package.json
├── package-lock.json
└── README.md
```

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the local development server

```bash
npm run dev
```

Open the local URL printed in the terminal (usually `http://localhost:5173/`).

### 3. Create a production build

```bash
npm run build
```

Vite outputs the optimized static site into `dist/`. To preview the production build locally:

```bash
npm run preview
```

---

## Configuration & Customization

### WhatsApp Configuration
- **Number & greeting name:** Update `WHATSAPP_NUMBER` (digits only with country code, e.g. `"919898815724"`) and `OWNER_NAME` at the top of `src/js/script.js`.
- **Displayed phone number:** Update the visible `+91 9898815724` text in the Contact section of `index.html`. (`src/js/script.js` automatically keeps all `wa.me` link `href` attributes synced with `WHATSAPP_NUMBER`.)

### Google Sheets Integration
- **Web App endpoint & lead source:** Update `GOOGLE_SCRIPT_URL` and `LEAD_SOURCE` at the top of `src/js/script.js`.
- **Expected sheet columns:** `Timestamp`, `Customer Name`, `Mobile Number`, `Preferred Language`, `Area of Interest`, `Message`, `Lead Source`.
- Enquiries are sent via a CORS `POST` request to the Google Apps Script Web App URL (no Google API keys or spreadsheet IDs are stored in frontend code).

### Images, Branding & Social Links
- **About section photograph:** Save Vrunda's photo in `public/images/` (for example, `public/images/vrunda.jpg`), then follow the `OWNER PHOTOGRAPH PLACEHOLDER` comment in `index.html` to swap `.about-photo-placeholder` for an `<img>` tag pointing to `images/vrunda.jpg`.
- **Hero & wellness card photos:** Configured in `index.html` (currently using Pexels URLs). If you add local copies later, place them in `public/images/` and update the `src` paths in `index.html`.
- **Favicon & social preview metadata:** Update `<link rel="icon">` and `og:image` / `twitter:image` tags in `<head>` of `index.html`.
- **Social links & copy:** Update Instagram/Facebook links in `index.html`, and keep `translations` (`en`, `gu`, `hi`) in `src/js/script.js` in sync with `index.html` text.
