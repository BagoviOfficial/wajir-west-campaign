# Wajir West Constituency — Public Information Platform

A mobile-first public information portal built with Next.js App Router and Bootstrap 5. It separates documented parliamentary and development records from proposed programmes, and provides transparent source attribution.

## Technology

- Next.js 16.5.1 (App Router)
- React 19.2
- TypeScript 5
- Bootstrap 5.3.9 via jsDelivr CDN
- Vercel deployment with Git integration

## Current implementation

- Responsive public landing page
- Project portfolio with searchable/filterable sample records
- Parliamentary information page linked to the official Parliament of Kenya profile
- Proposed programmes page, clearly labelled as proposals
- Media library page
- Public feedback/contact page (front-end demonstration only)
- Administration overview (UI demonstration only; not an authenticated CMS)
- Accessibility, privacy and attribution guidance

## Important data notice

Any project cards, counts, budgets, status labels or media used as examples are illustrative placeholders, not claims about completed work or public expenditure. Replace them only with independently verifiable source material. Do not publish personal beneficiary data. Attribute every project to its actual funding and implementing institution.

The site does not include voter profiling, political-preference inference, targeted political messaging, scraped contact lists or bulk unsolicited SMS functionality.

## Local development

Requirements: Node.js 22.12+ (or a compatible supported Node.js 22/24 release) and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run lint
npm run build
npm start
```

## Vercel deployment

1. Import `BagoviOfficial/wajir-west-campaign` into Vercel.
2. Set the project framework preset to Next.js and the root directory to `./`.
3. No environment variables are required for the public demo.
4. Deploy the `main` branch. Subsequent pushes to `main` deploy automatically; other branches create previews.

For a production CMS, connect a database and an authentication provider, implement role-based access, server-side validation, audit logging, backups, and an editorial approval workflow before enabling content changes. Do not expose administrative write routes without authentication.

## Project structure

```
app/
  admin/
  contact/
  manifesto/
  media/
  parliament/
  projects/
  globals.css
  layout.tsx
  page.tsx
components/
  SiteHeader.tsx
  SiteFooter.tsx
  ProjectExplorer.tsx
lib/
  data.ts
public/
  images/
```

## Legal and governance

This repository is a software implementation, not legal advice or a determination of electoral compliance. Review applicable Kenyan data-protection and electoral requirements before collecting personal information or publishing campaign-related material. Provide clear privacy notices, minimise collection, and honour applicable rights and opt-outs.

## Attribution

The parliamentary profile link points to the Parliament of Kenya. Other public records must be added with their own source links and publication dates.

Built for Bagovi Technologies.
