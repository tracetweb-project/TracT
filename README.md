# Trace Technologies — React Website

A responsive nine-page corporate website starter built with React, JavaScript, Vite, React Router, Framer Motion, Lucide React and custom CSS.

## Pages
- Home
- AI Solutions
- Performance Engineering
- Software Engineering
- Products
- Industries
- Case Studies
- About
- Contact

## Run locally
1. Install Node.js (LTS).
2. Extract this project.
3. Open a terminal in the project folder.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open the local URL shown by Vite (usually http://localhost:5173).

## Production build
Run `npm run build`. The production website is generated in `dist/`.
Run `npm run preview` to preview the production build locally.

## Before publishing
- Confirm the official domain, company email and replace `info@tracet.net` where used if different.
- The contact form currently opens the visitor's email application using a `mailto:` link. Connect it to a secure backend, email service or CRM before production.
- Confirm LoadTracer link and current product capabilities.
- Replace any placeholder case study content with approved, factual project details.
- Add verified phone and LinkedIn details to the global footer when available.
- Replace the draft privacy policy and terms with approved legal documents.
- Configure HTTPS and an HTTP-to-HTTPS redirect at the production hosting provider.
- For Google Search Console HTML-tag verification, set `VITE_GOOGLE_SITE_VERIFICATION` to the token supplied by Search Console during the production build. Submit `https://tracet.net/sitemap.xml` after confirming the production domain.
- Test all pages and forms on target browsers and mobile devices.

## Main folders
- `src/components/` reusable layout and section components
- `src/pages/` individual page components
- `src/data.js` shared service and industry data
- `src/styles.css` responsive design system and page styling
