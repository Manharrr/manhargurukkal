# Manhar Gurukkal CK — Software Developer Portfolio

A clean, responsive, editorial-style software engineering portfolio for **Manhar Gurukkal CK**, built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **React Router**, **Zod**, and **EmailJS**.

---

## Technology Stack

- **Framework & Build:** React 19, TypeScript, Vite
- **Routing:** React Router (`/` and dedicated `/projects/:slug` case study routes)
- **Styling & Typography:** Tailwind CSS v4, CSS custom properties (Dark `#0A0A0A` primary theme + Light theme toggle), locally bundled `@fontsource/space-grotesk`, `@fontsource/inter`, and `@fontsource/jetbrains-mono`
- **Icons:** `lucide-react` + responsive custom SVG system architecture diagrams
- **Validation & Contact Email:** Zod schema validation + `@emailjs/browser`
- **Testing & Linting:** Vitest, Testing Library (`@testing-library/react`, `@testing-library/jest-dom`), ESLint, TypeScript (`tsc -b`)

---

## Folder Structure

```text
.
├── public/
│   ├── 404.html                         # SPA fallback for GitHub Pages static routing
│   ├── favicon.svg                      # Geometric M monogram favicon
│   ├── Manhar-Gurukkal-CK-Resume.pdf    # Served resume PDF for preview and download
│   ├── robots.txt                       # Search engine crawler directives
│   └── sitemap.xml                      # Sitemap for root and project case study routes
├── src/
│   ├── components/
│   │   ├── diagrams/                    # Responsive SVG architecture diagrams
│   │   ├── layout/                      # Navbar, MobileNavDrawer, Footer
│   │   ├── projects/                    # Scoped project visual/architecture preview cards
│   │   ├── sections/                    # Hero, About, Experience, Projects, Skills, Education, Notes, Contact
│   │   └── ui/                          # SectionHeading, Reveal, ResumeModal
│   ├── data/
│   │   ├── profile.ts                   # Personal info, experience timeline, education data
│   │   ├── projects.ts                  # Featured projects & technical case study data
│   │   └── skillsAndNotes.ts            # Categorised skills & upcoming engineering notes
│   ├── hooks/                           # useTheme, useReveal, useActiveSection
│   ├── pages/                           # HomePage, ProjectCaseStudyPage, NotFoundPage
│   ├── schemas/                         # Zod contact form validation schema
│   ├── services/                        # EmailJS delivery service, anti-spam & formatting
│   ├── styles/                          # Theme variables, fonts, reduced-motion CSS
│   ├── test/                            # Vitest unit & integration suites
│   ├── types/                           # Centralized TypeScript interfaces
│   ├── utils/                           # Document title & Open Graph metadata helper
│   ├── App.tsx
│   └── main.tsx
├── .env.example                         # Required environment variable names (no secrets)
├── vercel.json                          # Clean SPA URL rewrite config for Vercel
├── vite.config.ts
└── vitest.config.ts
```

---

## Local Development

### 1. Prerequisites
- **Node.js** `>= 20` (verified on Node `v24.10.0`)
- **npm** `>= 10`

### 2. Installation & Setup

```bash
npm install
cp .env.example .env.local
```

Populate `.env.local` with your EmailJS credentials (see **Contact Form Email Integration** below). Never commit `.env` or `.env.local` to Git.

### 3. Run Development Server

```bash
npm run dev
```

### 4. Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite local development server |
| `npm run build` | Run TypeScript project check (`tsc -b`) and build `dist/` |
| `npm run preview` | Preview the production `dist/` bundle locally |
| `npm run lint` | Run ESLint across all TypeScript/TSX files |
| `npm run test` | Execute Vitest unit & integration test suite |

---

## Environment Variable Configuration

Create a `.env.local` file in the project root based on `.env.example`:

```env
VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id
VITE_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key

# '/' for Vercel/root domains or '/manhargurukkal/' for GitHub Pages project hosting
VITE_BASE_PATH=/

# Optional canonical domain URL after deployment (e.g. https://manhargurukkal.dev)
VITE_SITE_URL=
```

---

## Contact Form Email Integration (EmailJS)

The contact form in `src/components/sections/ContactSection.tsx` validates inputs with Zod (`src/schemas/contactSchema.ts`) and sends inquiries via `@emailjs/browser` (`src/services/emailService.ts`).

### Setup Checklist

1. **Create / Open your EmailJS Account:** Sign in at [dashboard.emailjs.com](https://dashboard.emailjs.com/).
2. **Connect Email Service:** Connect your Gmail/SMTP service (set target recipient email to `manhargurukkal2@gmail.com`) and copy the **Service ID** to `VITE_EMAILJS_SERVICE_ID`.
3. **Configure Email Template:**
   - Set **To Email** to `manhargurukkal2@gmail.com` (fixed in EmailJS template settings).
   - Set **Reply-To** to `{{reply_to}}` (or `{{from_email}}`).
   - Set **Subject** to `{{subject}}` (formatted by the app as `New Portfolio Enquiry — [Visitor Subject]`).
   - Set **Body** to use `{{email_body}}` or individual variables:
     ```text
     Name: {{from_name}}
     Email: {{from_email}}
     Subject: {{raw_subject}}
     Message:
     {{message}}

     Submitted: {{submitted_at}}
     ```
   - Copy the **Template ID** to `VITE_EMAILJS_TEMPLATE_ID`.
4. **Public Key & Origin Restrictions:**
   - Copy your **Public Key** from **Account → General** to `VITE_EMAILJS_PUBLIC_KEY`.
   - In EmailJS **Security / Allowed Origins**, restrict requests to your production domain and `http://localhost:5173`.
   - Enable EmailJS built-in reCAPTCHA / domain restrictions if desired. The app also enforces client-side Zod validation, honeypot filtering, duplicate-submission prevention, and a 45-second submission cooldown.
5. **Production Environment Variables:** Add `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` to your hosting provider (Vercel Project Settings → Environment Variables, or GitHub Actions Repository Secrets).

---

## Updating Content

### Update Personal Information, Experience, or Education
Edit `src/data/profile.ts` (`PERSONAL_PROFILE`, `EXPERIENCE_LIST`, `EDUCATION_LIST`). All sections read from this centralized file.

### Add or Update a Project / Case Study
1. Add the project card entry to `PROJECTS_LIST` in `src/data/projects.ts`.
2. If the project includes a dedicated case study page (`/projects/<slug>`), add its detailed record to `CASE_STUDIES` in `src/data/projects.ts` and set `hasCaseStudy: true` and `caseStudyPath: '/projects/<slug>'`.
3. Optionally add a custom diagram variant in `src/components/diagrams/`.

### Update Skills or Engineering Notes
Edit `SKILL_CATEGORIES` and `ENGINEERING_NOTES` in `src/data/skillsAndNotes.ts`.

### Update the Resume PDF
1. Replace `public/Manhar-Gurukkal-CK-Resume.pdf` with your latest approved CV (keeping the exact filename `Manhar-Gurukkal-CK-Resume.pdf`, or updating `resumePath` / `resumeFilename` in `src/data/profile.ts`).
2. Verify both preview and download actions after replacing the file.

### Add Project Screenshots
1. Place optimized `.webp` or `.png` screenshots inside `public/screenshots/` (verify no confidential company or customer data is visible).
2. Add a `screenshotUrl` property to `ProjectSummary` / `CaseStudyDetail` in `src/types/portfolio.ts` and render `<img loading="lazy" alt="..." />` inside `ProjectPreview.tsx` and `ProjectCaseStudyPage.tsx`.

---

## Production Deployment

### Option A: Vercel (Recommended)
1. Import the GitHub repository into Vercel (`Framework Preset: Vite`).
2. Set environment variables (`VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`, and `VITE_SITE_URL`).
3. `vercel.json` automatically rewrites `/projects/*` routes cleanly to `index.html`.
4. After deployment, update `public/sitemap.xml` and `public/robots.txt` with your production domain.

### Option B: GitHub Pages
1. Build with `VITE_BASE_PATH=/manhargurukkal/` (or set in a GitHub Actions workflow using repository secrets for `VITE_EMAILJS_*`).
2. Deploy the `dist/` directory using `actions/deploy-pages`. `public/404.html` and `index.html` include clean SPA route restoration for `/projects/*` paths.

---

## Testing

Run all automated checks before deploying:

```bash
npm run lint
npm run build
npm run test
```
