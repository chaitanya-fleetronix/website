# Fleetronix Systems — website

Five-page marketing site for Fleetronix Systems Private Limited: cargo sealing, seal scanning, GPS/SIM tracking, control-tower monitoring, alerts and analytics for material logistics.

## Stack

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 (design tokens in `app/globals.css`) · Three.js + @react-three/fiber + @react-three/drei (home hero) · Framer Motion (purposeful motion only).

```bash
npm install          # .npmrc sets legacy-peer-deps for R3F's optional native peers
npm run dev          # http://localhost:3000
npm run build && npm start
npm run typecheck
npm run images       # regenerates placeholder imagery from /mock (see below)
```

## Pages

| Route         | Content                                                                                  |
| ------------- | ---------------------------------------------------------------------------------------- |
| `/`           | Hero (3D + photo fallback), trusted clients, challenges, solution overview, how it works, industries, product preview, company intro, closing CTA |
| `/solutions`  | Capabilities, integration & support, six-step workflow, port-to-plant / mine-to-plant, industries vs materials |
| `/about`      | Company (`#company`), journey (`#journey`), founders, team (`#team`), testimonials (`#testimonials`) |
| `/contact`    | Contact details + general enquiry form (`#enquiry`)                                      |
| `/book-demo`  | Demo overview + demo request form                                                         |

## Content that must be supplied before publication

All business content lives in `/data` and is typed in `/types`. Anything marked `placeholder: true` renders with a visible **dashed "to be confirmed" chip** and must be replaced or removed before go-live. Nothing fictional is presented as fact.

| Item                          | Where                             | Status                                   |
| ----------------------------- | --------------------------------- | ---------------------------------------- |
| Client logos                  | `data/home.ts` → `clientLogos`    | Placeholders; add files under `public/logos` and set `src` |
| Product screenshots           | `data/home.ts` → `productPreviews` | Placeholder frames; add `src` after removing sensitive data |
| Company milestones            | `data/about.ts` → `milestones`    | Placeholders                              |
| Founder profiles + photos     | `data/about.ts` → `founders`      | Placeholders                              |
| Testimonials                  | `data/about.ts` → `testimonials`  | Placeholders                              |
| Mission / vision statements   | `data/about.ts` → `companySection` | `null` (section hidden until supplied)   |
| Office address                | `data/site.ts` → `company.address` | `null` (shown as "To be confirmed")       |
| Phone number                  | `data/site.ts` → `company.phone`  | `null` (never displayed unless approved)  |
| Approved logo SVG             | `components/layout/Logo.tsx`      | Text wordmark until supplied              |
| Privacy text                  | `data/site.ts` → `privacyNotice`  | Draft wording; confirm with Fleetronix    |

The brochure referenced in the brief was not attached; company copy is derived from the design mocks and the brief only. No numerical achievements are displayed.

### Placeholder imagery

The photographs in `public/images` are **crops from the AI-generated design mocks in `/mock`**, produced by `scripts/extract-mock-images.mjs` (plus `scripts/patch-hero-text.mjs`, which softens slogan text baked into the hero crop). They are stand-ins for approved photography. Replace the files at the same paths (or update the paths in `/data`) and delete the scripts when real assets arrive.

## Forms and submission services

Both forms validate on the client (`lib/validation/*`) and again on the server in `app/api/enquiry` and `app/api/demo`, which hand validated payloads to a server-side provider (`lib/services/server/provider.ts`).

| `SUBMISSION_MODE` | Behaviour                                                                   |
| ----------------- | --------------------------------------------------------------------------- |
| `mock` (default)  | Accepts valid payloads, returns a reference, delivers nothing. The UI labels forms as a preview and success messages state that nothing was sent or booked. |
| `webhook`         | POSTs `{ kind, receivedAt, payload }` to `ENQUIRY_WEBHOOK_URL` / `DEMO_WEBHOOK_URL` with optional `Authorization: Bearer $SUBMISSION_WEBHOOK_TOKEN`. |

To connect a CRM or email API, implement `SubmissionProvider` in `provider.ts` and return it from `getProvider()`. Set `NEXT_PUBLIC_SUBMISSION_MODE=live` to remove the preview notices once a real provider is connected. Secrets stay server-side; see `.env.example`.

## Structure

```
app/            routes, layout, globals.css (design tokens), API routes
components/ui   design system: Button, Card, Section, fields, Dialog, Disclosure, Toast, states, LogoGrid, FeatureCard, WorkflowSteps, Timeline, ProfileCard, TestimonialCard, ScreenshotFrame, Badge/DevPlaceholder, StatusMessage, Reveal
components/layout  Header (sticky glass + mobile menu), Footer, PageHero, CtaBand, Logo
components/3d   HeroScene (dynamic import; pauses off-screen/hidden tab; DPR 1–1.5; reduced-motion aware) + loader with WebGL/constrained-device fallback
components/{home,solutions,about,forms}  page-specific sections and the two forms
hooks/          useFormSubmission, useWebGLSupport, usePageVisibility
lib/            utils, validation (shared by client + server), services (client + server provider)
data/           all copy and structured content
types/          shared TypeScript types
```

## Accessibility and performance notes

- Semantic landmarks, skip link, visible rose focus rings, labelled fields with `aria-describedby` errors and hints, `aria-live` status messages and toasts, focus-trapped dialog with Escape/overlay close and focus restore.
- `prefers-reduced-motion` disables entrance motion, menu/dialog transitions and 3D animation.
- Hero text and actions are server-rendered and do not depend on the 3D bundle. Images use `next/image` with reserved dimensions; below-the-fold images lazy-load.
