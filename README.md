# Ayushmaan Manhas — Portfolio Website

A responsive, one-page developer portfolio built with React, TypeScript and Vite. The design uses a navy / blue palette aligned with the resume and focuses on backend engineering, FinTech payment systems and production operations.

## Included

- Checkout simulator: four payment failures (duplicate charge, forged webhook, out-of-order events, offline merchant), each with a safeguard to switch off
- BankTech demo: a small double-entry ledger with transfers, holds and reversals
- The Study Shack demo: an attendance register that updates a student's phone
- Skills that can be searched and filtered by where they were used
- Command-line version of the resume, and quick actions on Ctrl K / ⌘ K
- Experience, education, projects and contact sections, responsive down to small phones
- Keyboard support and reduced-motion support throughout

All text and demo scenarios live in `src/data.ts`; each interactive part is one file in `src/components/`. The demos use sample data and run entirely in the browser.

Also included:

- GitHub and LinkedIn links
- Downloadable resume (`public/Ayushmaan_Manhas_Resume.docx`)
- SEO and social-preview metadata
- No UI component framework or icon dependency; lightweight custom CSS and inline SVG icons

## Run locally (Windows)

Install Node.js 20 or newer. Then open this folder in Terminal / PowerShell:

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Production build

```powershell
npm run build
npm run preview
```

The production website is generated in the `dist` folder.

## Deploy to Vercel

1. Create a GitHub repository for this portfolio and push the project files.
2. Sign in to Vercel using GitHub and choose **Add New → Project**.
3. Import the portfolio repository.
4. Keep the detected Vite settings: build command `npm run build`, output directory `dist`.
5. Deploy. Vercel will provide a public `*.vercel.app` URL.
6. Add a custom domain later if you purchase one; it is not required to publish the first version.

Every push to the connected GitHub branch will trigger a new deployment.

## Before publishing

- Confirm the contact details, employer wording and project descriptions.
- Replace the DOCX resume in `public/` when the resume changes. The current download button serves the included Word file.
- A custom domain and a hosted live demo for either project are intentionally not assumed.
- Keep repository credentials, `.env` files, client data and production secrets out of this public repository.

## Content accuracy notes

- The gateway is described without disclosing confidential transaction values or client names.
- BankTech is identified as a portfolio application, not a licensed bank or live-money service.
- The Study Shack Lighthouse figures are qualified as measurements from the local production build.
- Redis, Docker, Kubernetes and Python are listed as areas currently being explored, not as established production experience.
