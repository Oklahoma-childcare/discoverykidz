# Dizcovery Kidz Club House #3 — Website

A complete, responsive five-page static site for the **Marlow, Oklahoma** provider. The design is original, using an illustrated imaginary clubhouse and a custom logo concept. It is an independent informational design and is not represented as an official provider-owned site unless the center approves it.

## Pages

- Home (`/`)
- Age groups (`/programs/`)
- The clubhouse / about (`/about/`)
- FAQs (`/faq/`)
- Contact (`/contact/`)

## Running locally

Node.js 18 or newer is recommended. No npm dependencies are necessary.

```bash
npm run dev
```

The development server binds to `0.0.0.0` and displays both the Local URL (`http://localhost:5173/`) and Network URLs for other devices on the same LAN. For port changes, set the `PORT` environment variable, e.g. PowerShell: `$env:PORT=5174; npm run dev`.

## Building and deployment

```bash
npm run build
npm run preview
```

Vercel setup:
1. Import the repository into Vercel.
2. Select **Other** for framework preset.
3. Use **npm run build** as the build command.
4. Set output directory to **dist**, or rely on the supplied `vercel.json` (already configured).
5. No environment variables or `npm install` step are required.

The static pages use `/programs/`, `/about/`, `/faq/`, and `/contact/` routes with `index.html` in each directory. Do not change the output directory to `public` or it will conflict with the build's output.

## Brand and photography

- Brand colors: deep blue-green `#213D47`, coral `#E97763`, mint `#C8E5D9`, buttery yellow `#F4C86B`, cream `#FFF9EE`.
- `assets/logo.svg` is a custom, unapproved logo **concept**; replace it with the provider's authorized logo if one is available.
- All illustrations are original and bundled locally. The illustrations do **not** depict the actual childcare facility.

## Data sources and QA

See `UNVERIFIED-ITEMS-AUDIT.md` for provider identity, hours conflicts, licensing issues, Facebook-page verification and outstanding checks. Public pages intentionally omit licensed capacity, tuition figures, and unverified claims about curricula/staff/availability.

**Public-state provider ID:** `K830057690`  
**Verified state listing:** https://ccl.dhs.ok.gov/providers/K830057690

## Prepublication checklist

- Have the center confirm the official logo, branding permission, and use of business name.
- Confirm current opening hours, tuition, enrollment, age groups, and contact details.
- Confirm ownership of the linked Facebook business page.
- Check the state's live licensing record and any subsequent corrective-action results before launch.
- Test live Vercel domain, links, and social sharing preview after deployment.
