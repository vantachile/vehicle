<div align="center">

<img src="public/brand/mark.svg" width="92" alt="VANTACHILE mark">

# VANTACHILE

### DETAILING PAINT CORRECTION AND SURFACE PROTECTION

**A premium digital showcase for measured surface care.**

[Website](#) · [Project structure](#project-structure) · [Local development](#local-development) · [Deployment](#deployment)

<br>

<img src="assets/readme-motion/01-automotive-correction.gif" width="100%" alt="Animated automotive paint correction visual">

<br>

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149eca?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss)](https://tailwindcss.com/)
[![Motion](https://img.shields.io/badge/Motion-13-7b61ff)](https://motion.dev/)
[![Supabase adapter](https://img.shields.io/badge/Data-Supabase%20ready-3ecf8e?logo=supabase)](https://supabase.com/)

</div>

---

## 01. Project overview

VANTACHILE is a premium detailing and protective-coatings website built around a simple principle: the result should be demonstrated through the condition of the surface, the work performed on it, and the protection applied afterwards. The site is not structured as a generic car wash landing page. Its content covers paint correction, ceramic protection, interior restoration, maintenance, specialist aviation work, solar-panel coatings, marine detailing, architectural glazing and fleet services.

The visual direction is deliberately restrained. Deep charcoal backgrounds, cool silver typography, thin rules, technical labels and large photographic frames create the atmosphere of a specialist workshop rather than a mass-market automotive template. Motion is used to guide attention and explain the work. It is not intended to turn every element into an animation or to compete with the photography.

The repository contains a Next.js App Router application, a typed content model, seed content, a file-backed content adapter, a Supabase adapter, reusable visual components and a GitHub Pages workflow for a static marketing-site build. The public routes render from a central content store. This separation makes it possible to adjust copy, imagery, navigation and service information without rewriting page layouts.

The project is presented as a digital showcase. Business contact details, operating hours, service areas and several commercial values in the seed data are intentionally incomplete or representative. They should be reviewed before the website is used as a live commercial channel. The codebase also contains data-layer foundations that are not the same thing as a complete deployed administration system. In particular, the supplied source snapshot does not include a database schema, a complete portal route tree or production credentials. Those pieces must be supplied and tested separately if a managed CMS workflow is required.

### What the website is designed to communicate

- The difference between cleaning a surface and correcting it.
- Why preparation must happen before a coating is applied.
- How paint correction, interior work and protection fit into one service sequence.
- How the same surface-care discipline can be applied to vehicles, aircraft, vessels, solar arrays and building glass.
- What a customer can expect from an inspection, quotation and maintenance conversation.
- The quality of the work through real project photography and before-and-after comparisons.

### What this repository contains

- A responsive marketing website built with Next.js and React.
- Typed business, brand, navigation, page, service and collection content.
- Seed data for the main website experience.
- Reusable sections, cards, galleries, timelines, visualisations and motion components.
- A local JSON file adapter and a Supabase adapter for content and lead data.
- Search-engine metadata, sitemap, robots configuration, manifest and Open Graph artwork.
- A GitHub Actions workflow that builds a static export for GitHub Pages.
- Four animated project visuals in `assets/readme-motion/` for this README.

---

## 02. Visual direction and design system

The interface uses a dark, technical visual language. The background is close to black rather than pure black, which gives the photography room to hold contrast without making the page feel flat. Silver and ceramic-white text carry the hierarchy. Muted green details are used sparingly as a surface-care accent. The result is intended to feel precise, calm and considered.

The design relies on a few repeated visual decisions. Large headings establish the subject of a section. Small uppercase labels provide context without adding another paragraph. Thin borders separate surfaces and panels. Photographs are presented in wide frames with carefully controlled ratios. Spacing is generous around major statements, while service cards and technical information use tighter, consistent internal rhythm.

The system is not based on a large collection of unrelated visual effects. The same visual vocabulary appears in the navigation, service cards, gallery, process timeline, comparison components and footer. Repetition is useful here: it makes the website feel like one product even though it contains several different service categories.

### Colour and contrast

The palette is defined through CSS variables and utility classes in `src/app/globals.css`. The names used throughout the interface include ink, pitch, silver, chrome and ceramic. These names describe roles in the design rather than arbitrary decoration. Dark surfaces establish depth, silver supports readable copy, chrome is reserved for prominent display text and ceramic provides a restrained accent.

When changing the palette, update the central tokens before adding one-off colour values to individual components. This keeps the site consistent and reduces the chance that a new page will introduce a slightly different version of an existing colour. Check text contrast on both the primary background and translucent panel surfaces. A muted label can look elegant on a large monitor and become difficult to read on a phone if its contrast is reduced too far.

### Typography and hierarchy

The interface distinguishes display headings, section titles, ledes, body copy and technical labels. A heading should identify the subject of the section, not repeat the paragraph beneath it. A lede provides the short explanation that allows a visitor to decide whether to continue reading. Body copy carries the detailed explanation. Technical labels and readouts are supporting information and should remain visually secondary.

Avoid increasing font size everywhere to make the website feel more premium. The hierarchy depends on contrast between roles. A large display line is effective because the surrounding interface is quieter. If every label becomes oversized, the page loses its rhythm and the photographic work has less room to communicate.

### Photography

Photography is a core part of the product rather than a decorative background. The project images live under `public/work/`, grouped by subject or project. The image paths are referenced by the typed seed content and the gallery data. Keep the original source images at their existing dimensions when possible. Use appropriately sized derivatives for new content rather than replacing a high-resolution original with a small thumbnail.

Every image should have meaningful alternative text. Describe the visible subject and the context that matters to the page. Avoid keyword lists in `alt` text. If a photograph is purely decorative and conveys no information, the component should mark it as decorative rather than providing a misleading description.

---

## 03. Animated project visuals

The animations below are generated from project photography already present in the repository. They are not browser screenshots, mock interface captures or recordings of a running website. Each GIF uses a slow photographic camera movement, a subtle information overlay and a progress indicator to make a short visual story suitable for a repository README. They are stored separately from the site's original photography.

### Automotive paint correction

<img src="assets/readme-motion/01-automotive-correction.gif" width="100%" alt="Animated view of automotive paint correction and a refined reflective finish">

The automotive visual introduces the core service philosophy. Paint correction is presented as a surface process, not a cosmetic shortcut. The photographic frame focuses on the vehicle body and the reflected environment. The animation is intentionally slow so the viewer can inspect the finish instead of watching a rapid transition.

### Solar-panel surface protection

<img src="assets/readme-motion/02-solar-coating.gif" width="100%" alt="Animated solar panel coating and surface comparison visual">

The solar visual represents the specialist side of the service catalogue. The website explains photovoltaic glass preparation, coating behaviour and the practical effect of reducing soiling adhesion. Any performance or savings figure must retain its qualification and context from the service content. The animation itself is illustrative and should not be interpreted as a measured performance test.

### Aircraft detailing

<img src="assets/readme-motion/03-aircraft-care.gif" width="100%" alt="Animated aircraft detailing photograph with a restrained technical title overlay">

Aircraft detailing is treated as a specialist category rather than a variation of ordinary car washing. The service content discusses exterior surfaces, cockpit care and careful handling. The animation gives the category a clear visual identity while keeping the original project photograph intact.

### Ceramic surface protection

<img src="assets/readme-motion/04-surface-protection.gif" width="100%" alt="Animated close-up of a vehicle surface prepared for ceramic protection">

The final visual focuses on the protection stage. Preparation, correction and coating are connected steps. A coating should be described as a protective layer with a defined maintenance context, not as a permanent shield against every possible form of damage.

---

## 04. Main website experience

The public website is organised around a set of routes that cover discovery, proof, explanation and enquiry. The homepage introduces the brand and its primary services. The service index provides a broader catalogue. Individual service pages explain the work in more detail. The gallery provides visual evidence, while the process, about and FAQ pages answer questions that are not best handled by a short service card.

### Homepage

The homepage is assembled from focused sections rather than one long block of generic marketing copy. Its hero introduces the positioning statement, primary action and main image. The moving service marquee gives visitors a quick overview of the work categories. Service cards lead into the catalogue. Proof and comparison sections show the difference between preparation and the finished result. Additional sections explain the company's approach, specialist industries and trust information before the final call to action.

The page reads content through `getSiteContent()` and passes the relevant data into individual components. The route itself remains relatively small because the presentation details live in components under `src/components/site/home/`. This division is useful when a section needs a visual adjustment without changing the content model or the overall page assembly.

The homepage should remain selective. It is an introduction, not a replacement for every service page. Use it to establish the quality standard, make the main categories understandable and guide visitors to a relevant next step. Technical details that require qualification belong on the corresponding service page.

### Services index

The services index filters the service collection to published records, sorts those records by their configured order and converts them into card data through the projection layer. This keeps the presentation component independent from the full service document. A card receives only the information it needs to display a summary and a route.

The catalogue spans automotive detailing, paint correction, ceramic coating, interior work, maintenance, aircraft detailing, fleet services, marine work, solar-panel coating and architectural glass. The exact visible records depend on the seed collection and any configured content overrides. When adding a service, use the existing service document type and follow the same field conventions as the other seed files.

### Service detail pages

Service detail pages use the dynamic route `src/app/(site)/services/[slug]/page.tsx`. A slug identifies a published service document. The page can render a service-specific hero, metrics, actions, sections, supporting media and comparison information from the same content structure.

A service page should explain the work in the order a customer needs to understand it. Start with the problem or surface condition. Explain inspection and preparation. Describe the correction or cleaning stage. Explain the protective treatment and its limitations. Finish with aftercare, expected maintenance and a clear enquiry action. Do not promise a result that depends on a condition the team has not inspected.

### Gallery and before-and-after work

The gallery route renders published gallery records and published before-and-after projects. The `GalleryGrid` component handles the visual collection. The `BeforeAfter` component provides an interactive comparison where matching images can be examined with a draggable divider.

Comparison images should be selected carefully. The most useful comparisons use the same vehicle, a consistent angle and comparable lighting. A before-and-after pair that changes the camera position or exposure can make the result look more dramatic than the work itself. Keep captions factual and state what changed. If a comparison is illustrative rather than a documented job, label it accordingly.

### Process page

The process page uses a timeline to explain the stages of a typical service. A timeline works well for this subject because the order matters. Decontamination, inspection, correction, surface preparation, coating and aftercare are not interchangeable steps. The page should explain why each stage exists, not simply list a sequence of verbs.

### About page

The about page introduces the company, its approach and the context behind the work. It uses the shared content model and visual components for media, section headings and supporting motifs. Company history, credentials, location and operating claims should be verified before publication. If a detail is unknown, leaving the field blank is preferable to inventing a business fact.

### FAQ page

The FAQ page filters published questions and presents them through the browser component. The route also emits FAQ structured data based on the published question and answer records. Keep the visible answer and structured-data answer aligned. If an answer changes, update the content source rather than adding a separate hardcoded version to the page.

### Contact and quote routes

The current contact and quote routes render a Telegram-oriented page component. They provide a route destination for visitors who want to make an enquiry, but the supplied snapshot does not include a full multi-field quote form workflow. Review the contact settings before launch. Add real contact destinations, confirm that they work on mobile and desktop, and make the next step obvious to a visitor who does not use Telegram.

---

## 05. Technology stack

| Area | Technology | Role in this project |
| --- | --- | --- |
| Framework | Next.js 16 App Router | Routing, layouts, server rendering and static export |
| UI | React 19 | Component-based interface |
| Language | TypeScript 5 | Typed content and component contracts |
| Styling | Tailwind CSS 4 | Utility styling and responsive layout |
| Motion | Motion 13 | Interface transitions and animated presentation |
| Data validation | Zod 4 | Runtime validation utilities |
| Backend integration | Supabase JS and SSR packages | Optional database-backed content adapter |
| Quality | ESLint 9 | Static linting |
| Deployment | GitHub Actions and GitHub Pages | Automated static website publishing |

The package manifest is the source of truth for dependency versions. Use the lockfile when installing so that local development and CI resolve the same dependency graph. Do not update major framework versions as part of an unrelated visual change. Framework upgrades should be handled separately, with a build and route review after the update.

### Next.js App Router

The application uses the App Router directory structure. Route segments are represented by folders, and each public page is implemented with a `page.tsx` file. The site layout wraps the public route group and provides shared site-level components. The root layout owns the document shell and global stylesheet import.

Most page entry points are asynchronous server components. They load the content document and pass serialisable data into the visual component tree. Client components are used where interaction is required, such as carousels, draggable comparisons, accordions, filters and motion-driven controls.

### React

React components are grouped by responsibility. Brand components contain marks and wordmarks. Motion components contain reusable reveal, counter, marquee and transition behaviour. Site components represent larger areas of the public website. UI components provide smaller reusable primitives such as buttons, media frames and section wrappers.

When creating a new component, first check whether an existing component already handles the same responsibility. A new component is justified when it has a distinct contract or when it meaningfully reduces complexity in the caller. Avoid creating a separate abstraction for a single class name or a trivial wrapper that makes the component tree harder to follow.

### TypeScript

The content model in `src/content/types.ts` is central to the project. It defines shared primitives and the document shapes used by the site. Service records, navigation items, media references, statistics, page content and collection entries are represented through explicit types.

When changing a content field, update its type and every seed record that relies on it. Use narrow types for known categories and variants. Avoid turning a specific field into `any` just to bypass a compiler error. The point of the content model is to make the shape of the site understandable before a page is rendered.

### Tailwind CSS

Tailwind CSS 4 is used alongside project-specific CSS in `src/app/globals.css`. The global stylesheet defines the design tokens, reusable layout patterns, typography roles and specialised visual treatments. Tailwind utilities handle much of the component-level layout and responsive behaviour.

Keep the distinction clear. A one-off layout adjustment can live in the component. A design token or repeated visual treatment belongs in the shared stylesheet. If the same long class sequence appears in several places, consider whether it represents a reusable component or a shared style role.

### Motion

The `motion` package provides animation primitives used by the site. Motion should support hierarchy and feedback. Reveal transitions can introduce content as it enters the viewport. Counters can animate numerical readouts. Carousels and comparison controls can respond to user input. Ambient details can add depth to an otherwise static composition.

Respect reduced-motion preferences. Avoid adding motion to elements whose movement could interfere with reading or interaction. Keep animation duration and distance modest, and make sure the page remains understandable when motion is disabled or when a browser does not render a decorative effect.

---

## 06. Project structure

```text
vehicle-main/
├── .github/
│   └── workflows/
│       └── deploy-pages.yml
├── assets/
│   └── readme-motion/
│       ├── 01-automotive-correction.gif
│       ├── 02-solar-coating.gif
│       ├── 03-aircraft-care.gif
│       └── 04-surface-protection.gif
├── public/
│   ├── brand/
│   │   ├── mark.svg
│   │   ├── mark-mono.svg
│   │   └── mark-social.svg
│   └── work/
│       ├── aircraft/
│       ├── bmw3/
│       ├── bmw7/
│       ├── glc43/
│       ├── i8/
│       ├── panamera/
│       ├── sl65/
│       └── solar/
├── src/
│   ├── app/
│   │   ├── (site)/
│   │   │   ├── about/
│   │   │   ├── contact/
│   │   │   ├── faq/
│   │   │   ├── gallery/
│   │   │   ├── process/
│   │   │   ├── services/
│   │   │   ├── page.tsx
│   │   │   └── layout.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── manifest.ts
│   │   ├── not-found.tsx
│   │   ├── opengraph-image.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── brand/
│   │   ├── icons/
│   │   ├── motion/
│   │   ├── site/
│   │   └── ui/
│   ├── content/
│   │   ├── seed/
│   │   └── types.ts
│   └── lib/
│       ├── content/
│       │   └── adapters/
│       ├── supabase/
│       ├── asset.ts
│       ├── links.ts
│       ├── projections.ts
│       ├── seo.ts
│       ├── solar.ts
│       ├── time.ts
│       ├── utils.ts
│       └── validation.ts
├── next.config.ts
├── package.json
├── package-lock.json
├── postcss.config.mjs
├── tsconfig.json
└── README.md
```

The tree above highlights the primary application areas. The `public/work/` directory contains the original visual assets. The `assets/readme-motion/` directory is separate and exists for README presentation. Keeping these directories separate prevents documentation-only animations from becoming accidental website content.

### `src/app`

This directory contains route entry points, layouts and metadata files. Route files should remain focused on assembling the page and loading the data it needs. Shared presentation should live in components. Metadata should be generated through the shared SEO helpers where possible.

### `src/components/brand`

Brand components render the visual identity. They should not contain business data or page-specific marketing copy. If a mark changes, update the relevant SVG asset and confirm that all light and dark contexts remain legible.

### `src/components/motion`

This folder contains reusable animation behaviour such as reveal transitions, counters, marquees, parallax and page transitions. Keep the motion layer independent from business content. A reveal component should not need to know whether it is revealing a service, an FAQ answer or a gallery item.

### `src/components/site`

This is the main collection of website-specific components. It includes navigation, footer, service cards, gallery, process timeline, comparison blocks, FAQ interfaces, visual explanations and homepage sections. Components in this folder may understand the content model, but should still receive their data through props rather than reaching into seed files directly.

### `src/components/ui`

The UI folder contains reusable building blocks. A button should own its interactive and visual contract. A media frame should own image presentation and aspect-ratio behaviour. A section wrapper should provide consistent layout rules. Keep these primitives small and predictable.

### `src/content/seed`

Seed files provide the default content used by the website. They include brand identity, home-page content, service documents, FAQs, page content and collections. This is the easiest place to make a content-only change in the supplied configuration.

### `src/lib/content`

The content store combines seed content with optional adapter data. The store reads singleton documents and collections, merges singleton overrides with the seed and exposes helpers for published services, testimonials, FAQs and posts. The file adapter reads and writes JSON data under `.data/`. The Supabase adapter maps the same general interface to database tables.

### `src/lib`

The remaining library modules handle focused concerns such as asset paths, URL helpers, projections, SEO metadata, solar calculations, date and time formatting, validation and Supabase environment access. Keep these helpers free of presentation markup.

---

## 07. Content architecture

The website uses a typed content model instead of scattering business copy throughout JSX. The approach is especially useful for a service business because the same information can appear in multiple contexts. A service title may be used in navigation, a card, a detail-page heading and a related-services section. A central document makes those uses consistent.

The `SiteContent` shape combines singleton documents and collections. Singletons represent one document for a site area, such as brand settings, contact settings, navigation, footer, appearance, SEO, home, about, process, gallery and FAQ page content. Collections represent multiple records, such as services, gallery items, comparisons, testimonials, FAQs, pricing, posts, email templates, media and users.

The seed content is the baseline. The content store begins with `seedContent` and then applies any stored overrides. Singleton overrides are deep-merged so that changing one nested field does not require rewriting the entire document. Collection overrides replace the corresponding collection when an array is present. This behaviour is deliberate and should be considered when writing data through an adapter.

### Adding a service

1. Create or update a service document using the `ServiceDoc` type.
2. Give the service a stable `id` and a URL-safe `slug`.
3. Set its status to `published` only when its content is ready.
4. Assign an `order` value that places it correctly in the catalogue.
5. Provide a clear name, short name, category, card summary and motif.
6. Write a service-specific headline and lede.
7. Add actions that point to valid routes.
8. Add sections in the order a customer should understand them.
9. Reference media that exists under `public/` or a configured public storage location.
10. Check the services index and the dynamic detail route after the change.

A service should not be published just because its title and card summary exist. The detail page needs enough information to explain what is included, what preparation is required, what affects the result and how the customer should maintain the surface afterwards.

### Editing a singleton

Singleton content is grouped by page or responsibility. If the homepage headline changes, edit the home seed document rather than adding a second copy to the homepage component. If a contact method changes, edit the contact settings and then verify every component that reads those settings.

The deep-merge behaviour means that an override can contain only the fields it intends to change. However, the adapter must still store valid data. A malformed override can create a page state that is difficult to diagnose. Use the TypeScript types as the expected contract and validate external input before writing it.

### Publishing and ordering

Many collections include `status` and `order` fields. Public routes filter to published entries and sort them before rendering. A draft should remain absent from public pages. A record with an incorrect order value may still render, but it can appear in an unexpected position.

Do not use array position as a permanent identifier. Array position changes when records are inserted or reordered. Use a stable ID for relationships, especially where a homepage section points to a specific comparison project.

---

## 08. Data adapters and persistence

The project defines a `StoreAdapter` interface and provides two implementations. The file adapter is the zero-configuration default. The Supabase adapter is selected when the required Supabase environment values are present. Both adapters expose operations for reading and writing singleton content, collections, leads and analytics events.

### File adapter

The file adapter stores data in a `.data/` directory at the project root. It uses JSON files for singleton overrides, collection overrides, leads and analytics events. Writes are performed through a temporary file followed by a rename, which reduces the chance of leaving a partially written JSON document if a process is interrupted during a write.

This adapter is useful for local development and for environments where a persistent filesystem is available. It should not be treated as durable storage on an ephemeral serverless platform. A deployment platform may discard local files between instances or redeployments. If leads and content edits must survive those events, use a persistent database or storage service.

### Supabase adapter

The Supabase adapter reads singleton records from `site_settings` and collection records from `site_collections`. It maps lead records to the `leads` table and analytics events to `analytics_events`. The implementation expects those tables and columns to exist with compatible data types.

The repository snapshot contains the adapter code but does not contain a database migration or SQL schema for those tables. Before enabling the adapter in a real environment, create and review the schema, configure access policies and test every read and write operation. Do not assume that adding environment variables alone provisions the database.

### Environment selection

The adapter selector checks whether a Supabase URL and either a service-role key or an anonymous key are available. If they are present, the Supabase adapter is selected. If not, the file adapter is used. This selection is based on configuration presence, not on a successful database health check. A configured but incorrectly provisioned Supabase project can therefore be selected even if its queries fail.

Keep the service-role key private. It must never be exposed through a `NEXT_PUBLIC_` variable or committed to the repository. Use the least privileged key that supports the operations required by the server-side adapter. Review row-level security and server-side access before connecting a production database.

### Lead records

The content store contains helper functions for creating and updating lead records. A new lead receives an ID, a reference, timestamps, an initial status and a history event. Status and assignment changes append history entries. Notes are stored with their author and creation time.

The current public quote route is a Telegram-oriented page, so do not assume that a complete public lead-submission workflow is already wired into the visible website. If a quote form is added, connect it deliberately to the lead creation path, validate all fields on the server, apply spam protection and test the full submission lifecycle.

### Analytics events

The adapter interface includes event listing and event append operations. The file adapter retains a bounded local event history. The Supabase adapter queries a recent window and inserts new events. The public route tree in this snapshot should not be described as a complete analytics dashboard. Treat the event storage as a data-layer capability until an actual tracking integration and reporting interface have been implemented and verified.

---

## 09. Local development

### Requirements

- Node.js 20.9 or newer. Node.js 22 is used by the supplied GitHub Actions workflow.
- npm, which is used with the committed `package-lock.json`.
- Git for version control.
- A code editor with TypeScript and ESLint support.
- Optional: a Supabase project if you are testing the database adapter.

Check the installed runtime before installing dependencies:

```bash
node --version
npm --version
```

### Install dependencies

Clone the repository and enter the project directory:

```bash
git clone https://github.com/<your-account>/<your-repository>.git
cd vehicle-main
npm ci
```

`npm ci` installs the dependency graph recorded in the lockfile. Prefer it for repeatable setup. Use `npm install` when you intentionally need to modify dependencies and regenerate the lockfile.

### Start the development server

```bash
npm run dev
```

Open the local address printed by Next.js in the terminal. The development server supports hot reloading, so most component and stylesheet edits become visible without restarting the process. If a change affects environment variables or Next.js configuration, restart the server.

### Production build

```bash
npm run build
npm run start
```

The production build checks whether the application can be compiled for the configured deployment mode. The start command serves the built application in a Node.js environment. A successful development server is not proof that a production build will succeed, so run the build before merging or deploying.

### Lint and type checking

```bash
npm run lint
npm run typecheck
```

Linting checks code quality rules configured by ESLint. Type checking runs the TypeScript compiler without emitting output. Run both after changing components, content types, route logic or library functions.

### Available package scripts

| Script | Command | Purpose |
| --- | --- | --- |
| `dev` | `next dev` | Start local development |
| `build` | `next build` | Build the application |
| `start` | `next start` | Serve a production build |
| `lint` | `eslint` | Run ESLint |
| `typecheck` | `tsc --noEmit` | Run TypeScript checks |
| `hash-password` | `node scripts/hash-password.mjs` | Declared script; verify the referenced script exists before using |
| `build:static` | Static environment followed by `next build` | Build the static Pages target with a configured base path |

The package manifest declares `hash-password`, but the supplied archive does not include the referenced `scripts/hash-password.mjs` file. Do not rely on that command until the missing script is added and reviewed.

---

## 10. Configuration and environment variables

The site can run with seed content and the file adapter without a Supabase project. Supabase is optional for the basic local public-site experience. If the database adapter is required, configure the values below in the local environment and in the deployment environment that runs the server.

Create a local `.env.local` file:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

| Variable | Required for | Exposure |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase adapter and client configuration | Public URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase adapter selection when no service key is used | Public/anonymous key |
| `SUPABASE_SERVICE_ROLE_KEY` | Privileged server-side Supabase operations | Secret, server only |

Never put real credentials in README files, screenshots, issue reports or committed environment files. The `.env.local` file should remain local and should be excluded by `.gitignore`. If a key is exposed, rotate it in the provider dashboard.

### Static export variables

The GitHub Pages workflow configures the following variables during its build:

- `STATIC_EXPORT=1` enables the static-export configuration in `next.config.ts`.
- `NEXT_PUBLIC_STATIC_EXPORT=1` marks the public build as static.
- `PAGES_BASE_PATH` carries the base path supplied by GitHub Pages.
- `NEXT_PUBLIC_BASE_PATH` allows public asset helpers to account for the repository path.

For a manual static build, use the same variables and set the base path to the path where the repository will be hosted. A user site hosted at the domain root and a project site hosted under `/<repository>` do not use the same base path.

---

## 11. GitHub Pages deployment

The repository includes `.github/workflows/deploy-pages.yml`. It runs when code is pushed to the `main` branch and can also be started manually through GitHub Actions. The workflow checks out the repository, installs Node.js 22, runs `npm ci`, configures Pages, builds the static export, creates `.nojekyll` and uploads the generated `out/` directory as the Pages artifact. A second job publishes that artifact.

### Enable GitHub Pages

1. Push the project to a GitHub repository.
2. Open the repository settings.
3. Open the Pages section.
4. Set the publishing source to GitHub Actions.
5. Confirm that the workflow has permission to publish Pages.
6. Push a commit to `main` or start the workflow manually.
7. Open the Actions tab and inspect the build and deploy jobs.
8. Wait for the deployment job to complete.
9. Open the Pages URL reported by the deployment.
10. Test the homepage and several nested routes.

The workflow uses the Pages action output to determine the base path. This matters for project repositories because the published website may live below a repository-name segment rather than at the domain root. The Next.js configuration uses that value for the exported site and asset paths.

### Static export limitations

GitHub Pages serves static files. It does not run a Next.js server, server actions, API routes, middleware or a persistent Node.js process. The supplied workflow is specifically configured for a static marketing-site build. It should not be described as a full deployment of every possible server-side capability in the repository.

The comments in `next.config.ts` describe the intended separation between the full application build and the static marketing build. The workflow shown in the archive does not include a separate preparation script in the supplied file tree, even though the configuration comments refer to a static preparation step. Review the actual build output and route availability before assuming server-only areas have been removed correctly.

If a feature requires server-side persistence, authentication or privileged database access, deploy the full application to a compatible Node.js hosting platform and configure the server environment there. GitHub Pages remains suitable for the static public site when its limitations are understood.

### Deployment checks

After every deployment, test the site from the public URL rather than relying only on the local development server. Verify that CSS, fonts and images load under the repository base path. Open a service detail route directly in a new tab. Refresh a nested page. Test the navigation on a narrow screen. Confirm that the not-found route behaves as expected.

A deployment can report success while a path or asset is broken. A successful workflow means the artifact was built and published; it does not prove that every visitor journey has been manually verified.

---

## 12. Search visibility and metadata

The project includes shared SEO helpers and route metadata generation. Public pages use the `pageMetadata` helper so that titles and descriptions can be maintained in a consistent way. The root application also includes a manifest, robots configuration, sitemap generation and Open Graph image generation.

Metadata should be accurate and specific. A service page title should identify the service and the brand. A description should explain what the page offers without repeating a string of search terms. Avoid publishing a location claim unless the business actually serves that location. Search engines are more likely to understand a clear page with a specific subject than a page filled with repeated keywords.

### Sitemap

The sitemap is generated from the route and content configuration. When a new public route is added, check whether it should be included. Draft or unpublished content should not be presented as a public destination. If service slugs change, review internal links and any redirects that may be required.

### Robots

The robots route provides crawler instructions. It is not an access-control mechanism. Never rely on `robots.txt` to protect private pages or sensitive data. A URL that is disallowed for crawling may still be reachable by a visitor who knows the address.

### Structured data

The FAQ page builds FAQ structured data from the same published records used by the visible FAQ interface. Structured data should describe the page content accurately. Do not add hidden claims or ratings simply to seek enhanced search results. Search engines decide whether a rich result is displayed, even when the markup is valid.

### Open Graph

The project includes a generated Open Graph image route. Social previews should use the current brand identity and a short, readable statement. Test the final image at the dimensions and crop used by social platforms. A preview image is a summary of the page, not a replacement for page metadata.

---

## 13. Accessibility and interaction

Accessibility is part of the component contract. Interactive controls need clear names, keyboard access and visible focus treatment. A visual control that only works with a mouse is incomplete. A gallery filter should expose its current state. A draggable comparison should provide an accessible label and an interaction path that does not depend entirely on precise pointer movement.

### Keyboard navigation

Test the header, mobile navigation, FAQ controls, gallery filters, carousel controls and before-and-after slider with a keyboard. The focus order should follow the visual reading order. Focus should not disappear behind a fixed header or become trapped in a decorative region. Use semantic buttons and links for actions rather than clickable generic containers wherever possible.

### Reduced motion

Motion should respect the visitor's operating-system preference. A person who requests reduced motion should still receive all essential information. Replace large movement with a simple state change where possible. Avoid flashing, rapid scaling or continuous movement that makes the page harder to read.

### Images and alternative text

Alternative text should describe the useful content of an image. For a before-and-after pair, the labels should distinguish the two states. For a decorative background, empty alternative text may be appropriate. Do not use the file name as the alt text unless it is genuinely descriptive.

### Colour and readability

Check text against its actual background, including translucent panels and image overlays. Do not rely on colour alone to communicate a state. A selected filter, active navigation item or validation message should have a textual or structural cue as well as a colour difference.

### Responsive behaviour

The site should be tested at narrow phone widths, common tablet widths and desktop sizes. A layout that works at one desktop breakpoint can still fail on a smaller laptop or a phone in landscape orientation. Check long service names, large headings, navigation overflow, comparison controls and image crops.

---

## 14. Performance and media handling

The visual design uses large photographs, which makes image handling important. A high-resolution original provides flexibility, but sending every original to every visitor is unnecessary. Use the framework's image handling in the full application build and confirm that static export uses unoptimized image output as configured. Keep aspect ratios stable to avoid layout shift.

### Image recommendations

- Prefer WebP or AVIF for new photographic assets when the delivery pipeline supports them.
- Keep a high-quality source outside the public delivery path if a future image pipeline needs it.
- Export derivatives at realistic display dimensions.
- Avoid uploading a 4K image for a small card thumbnail.
- Provide an explicit aspect ratio or dimensions for media frames.
- Use descriptive file names based on the subject.
- Keep image compression visually clean around reflective paint and fine edges.
- Test the result on a high-density mobile display.

### Animation recommendations

The README GIFs are documentation assets, not website background videos. They use a limited palette to keep the files reasonably compact, but animated GIFs are still larger than a well-encoded modern video. Do not copy these GIFs into a high-traffic hero section without considering file size and playback behaviour.

For website motion, prefer CSS or Motion for interface transitions. Use a video format when the content is genuinely a moving photographic clip. Keep decorative animation silent, lightweight and optional. If a user can interact with a control, the control should not be blocked by a decorative layer.

### Loading strategy

Prioritise the main hero image when it is visible immediately. Defer images that appear far below the fold. Avoid loading multiple large media assets at the same priority. If a component contains a carousel, consider whether every slide needs to load at once or whether later media can be deferred.

### Layout stability

Image dimensions and aspect ratios should be known before the asset finishes loading. A page that jumps as its main images arrive feels unfinished and can cause accidental clicks. Use the existing media reference ratio fields and media frame component rather than creating ad hoc image containers with unknown dimensions.

---

## 15. Security and operational boundaries

The project contains code for a file-backed store and a Supabase-backed store. Neither adapter removes the need for server-side validation, authorization and secure deployment configuration. A data adapter is a persistence boundary, not a security policy.

Keep privileged credentials on the server. Never expose the Supabase service-role key to browser code. Validate every value that can be submitted by a visitor or editor. Use server-side checks even when a client component performs preliminary validation. Client-side validation improves usability but cannot be trusted as the only protection.

The repository snapshot does not provide a complete database schema or a full authentication and administration route tree. Do not expose the data-writing helpers to public visitors without an authorization layer. Before adding an editor, define who can sign in, which records each role can modify, how sessions are protected and how changes are audited.

For a public enquiry form, add rate limiting or an equivalent abuse-control layer. Validate email and phone fields according to the expected format, limit text lengths, reject unexpected payload shapes and avoid logging unnecessary personal information. Make sure the visitor receives a clear confirmation state without exposing internal database errors.

Keep dependencies current, but update them intentionally. Review release notes for major changes and run lint, typecheck, build and manual route checks after dependency updates. Do not commit generated build output, secrets, local data files or personal customer records.

---

## 16. Working with the visual components

The component library is designed to keep the visual experience consistent while allowing each page to present different information. The most important rule is to preserve the distinction between content and presentation. Components should receive content through props. Seed files should not import UI components. Route files should not duplicate large sections of markup that already exist in the component library.

### Header and navigation

The header owns the primary site navigation and responsive menu behaviour. When adding a route, update the navigation content and verify the desktop and mobile versions. A route that exists but is not linked may still be reachable, but it is not part of the visitor's natural path.

Keep labels concise. The navigation should help a visitor understand the main sections without turning into a list of every possible service. Related service routes can be grouped under the services navigation item.

### Service cards

Service cards translate a long service document into a compact summary. The projection helper keeps the card contract small. When a card looks incorrect, inspect the projection and the service data before adding a special case to the component.

A card should communicate the service category, a clear summary and a destination. It should not attempt to explain every detail of the service. That belongs on the detail route.

### Media frames

Media frames provide a consistent way to display photography and media motifs. They help maintain aspect ratios and visual framing. Use the existing component when adding a new image to a service or page. This keeps image presentation consistent and makes future changes to borders, overlays or loading behaviour easier.

### Before-and-after comparison

The comparison component is designed for two related images. Use it when the visual difference is meaningful and the images can be compared fairly. The initial divider position should reveal enough of both states to make the comparison understandable. Include labels so that the visitor does not have to infer which side is which.

### Gallery grid

The gallery grid presents a collection of project media and supports category-based browsing. Keep category names consistent with the gallery page content. Avoid adding a category that contains only one item unless it represents a meaningful service distinction.

### Process timeline

The process timeline explains ordered stages. Keep each stage focused on one action or decision. A useful stage has a title, a short explanation and, where appropriate, a supporting motif. If a process changes, update the content and confirm that the timeline still reads clearly on mobile.

### FAQ browser

The FAQ browser should help visitors find a relevant answer quickly. Use direct questions and concise first sentences. Longer explanations can follow when a topic needs qualification. Avoid using the FAQ as a place to hide important pricing or service limitations that should be visible on the main service page.

---

## 17. Solar calculation and specialist content

The repository includes a solar calculation utility and solar-specific visual components. Solar content is more sensitive to assumptions than a general detailing description because estimated energy output and financial savings depend on panel count, system characteristics, local conditions and the assumptions used in the calculation.

Keep calculation logic in the relevant library module rather than embedding formulas in JSX. A visual component should display the result and explain the assumptions. If the calculation changes, update its tests or add a clear verification example. Do not present an estimate as a guaranteed return.

The solar service seed content distinguishes between soiling recovery and cleaning efficiency. Preserve that distinction when editing the copy. A coating can reduce the amount of contamination that adheres between maintenance visits, but it should not be described as making a clean panel produce more power than its design allows. Any quoted performance figure must include its qualification and source context.

Specialist service categories should follow the same content discipline. Aircraft, marine and architectural-glass work each have different materials, operating conditions and maintenance requirements. Do not copy an automotive service description into a specialist category and replace the nouns. Explain the actual surface, the actual environmental exposure and the relevant limits of the treatment.

---

## 18. Recommended development workflow

A predictable workflow makes the project easier to maintain. Start by identifying whether a change is about content, layout, interaction, data or deployment. Many issues become more complicated when a content change is implemented as a component special case or when a visual adjustment is made by duplicating an entire page section.

### Content-only change

1. Find the relevant seed document.
2. Confirm the corresponding type in `src/content/types.ts`.
3. Update the content without changing unrelated fields.
4. Run the type checker.
5. Open the affected route locally.
6. Check the page at mobile and desktop widths.
7. Confirm that metadata and internal links remain accurate.

### Component change

1. Identify the component that owns the visual behaviour.
2. Read its current props and child structure.
3. Check whether the same component is used on other routes.
4. Make the smallest change that satisfies the design requirement.
5. Test the component in every context where it appears.
6. Verify keyboard behaviour and reduced-motion behaviour if it is interactive or animated.
7. Run lint, typecheck and production build.

### New route

1. Create the route under the appropriate route group.
2. Add a page entry point that loads the required content.
3. Use the shared layout and section components.
4. Add metadata through the SEO helper.
5. Update navigation if the route belongs in the primary visitor journey.
6. Review sitemap behaviour.
7. Test direct navigation and page refresh.
8. Check the static export if the route must be published on GitHub Pages.

### New media asset

1. Confirm that the asset is approved for publication.
2. Use a descriptive file name.
3. Export a web-friendly version.
4. Add the asset under the correct `public/work/` category.
5. Reference it from the relevant content document.
6. Write meaningful alternative text.
7. Check the crop at each responsive breakpoint.
8. Confirm that the image does not create a layout shift.

### Before merging

Run the following checks:

```bash
npm run lint
npm run typecheck
npm run build
```

If the change affects static hosting, run the static build as well. Inspect the generated `out/` directory and test the published result after deployment. A green type check does not replace a visual review, and a successful build does not replace a route test.

---

## 19. Troubleshooting

### The development server does not start

Confirm that the Node.js version is compatible with the installed Next.js version. Run `npm ci` to restore the dependency tree. If a process is already using the configured port, stop that process or use the alternate port reported by the development server.

### An image is missing

Check the exact path and letter casing. Local development on some file systems may hide case mismatches that fail on Linux hosting. Confirm that the image exists under `public/` and that the content record references the public URL path, not an operating-system file path.

### A nested route returns a not-found page

Check the route folder and dynamic slug. For a service detail route, confirm that a matching service record exists and that its status is `published`. Check internal links and ensure the slug matches exactly.

### A content edit does not appear

The page may be reading a different seed file or an adapter override may be replacing a collection. Inspect `getSiteContent()` and confirm which adapter is selected. Remember that singleton documents are deep-merged while collection arrays are replaced when an override array is present.

### Supabase is selected but data is empty

The adapter selector checks for environment values, not database health. Verify the project URL and key, confirm the expected tables exist and inspect the database policies. Check server logs for query errors. The supplied repository does not include the schema migration, so the database must be provisioned separately.

### The static site has broken asset paths

Check the Pages base path values used during the build. Project pages are usually served below a repository path. Confirm that the workflow passes the base path and that asset helpers include it where required. Rebuild after changing the repository name or deployment target.

### The GitHub Pages workflow fails

Open the failing job and inspect the first error rather than relying on the final summary. Confirm that `npm ci` succeeds, the Node.js version is correct, Pages is enabled and the workflow has the required permissions. If the build fails during static export, check whether a route depends on server-only functionality.

### The README GIFs do not display on GitHub

Confirm that the `assets/readme-motion/` folder is committed and that the relative paths in the README match the repository tree. GitHub renders Markdown relative to the repository root. If the repository uses a different default branch or the README is placed in a subdirectory, update the paths accordingly.

---

## 20. Known implementation boundaries

The supplied source should be described accurately. It is a substantial public website codebase with content and data-layer foundations, but the presence of a type or helper does not prove that a complete operational workflow has been connected to the user interface.

- The visible route tree includes home, about, contact, FAQ, gallery, process, quote, services index and dynamic service detail pages.
- The contact and quote pages currently render a Telegram-oriented page component.
- The content store supports seed content, file-backed overrides and a Supabase adapter.
- The repository snapshot does not include a Supabase SQL schema or migration files.
- The repository snapshot does not include a complete portal or admin route tree.
- The package manifest declares a password-hashing script whose target file is not present in the supplied archive.
- The GitHub Pages workflow is a static marketing-site deployment, not a full Node.js application deployment.
- The README animation assets are documentation visuals generated from the project's existing photographs. They are not recordings of the live website.
- Business contact fields, location data and some commercial information in seed content are blank or representative and need verification.

These boundaries are not reasons to avoid the project. They are the items that should be resolved before treating the repository as a production business platform. A reliable handover is explicit about what is present, what is optional and what still needs implementation.

---

## 21. Production readiness checklist

Use this list before connecting the website to a real business.

### Brand and content

- [ ] Confirm the legal and trading name.
- [ ] Confirm the logo files and approved brand colours.
- [ ] Review the positioning statement and all service descriptions.
- [ ] Verify every service claim and performance figure.
- [ ] Confirm which services are actually offered.
- [ ] Remove draft or representative content that should not be public.
- [ ] Confirm service order and navigation labels.
- [ ] Review all image rights and publication permissions.

### Contact and customer journey

- [ ] Add a working contact destination.
- [ ] Confirm the WhatsApp or Telegram link where applicable.
- [ ] Add a real email address if email enquiries are supported.
- [ ] Confirm service areas and operating hours.
- [ ] Explain the inspection and quotation process.
- [ ] Test contact actions on mobile and desktop.
- [ ] Add a clear confirmation state to any enquiry form.

### Data and security

- [ ] Decide whether the file adapter is suitable for the deployment environment.
- [ ] Provision the Supabase schema if the database adapter will be used.
- [ ] Review row-level security and server-side permissions.
- [ ] Keep service-role credentials private.
- [ ] Validate server-side inputs.
- [ ] Add abuse protection to public submission endpoints.
- [ ] Define retention and deletion rules for customer data.
- [ ] Test database failures and empty-data states.

### Quality and deployment

- [ ] Run lint.
- [ ] Run typecheck.
- [ ] Run the production build.
- [ ] Test all public routes.
- [ ] Test keyboard navigation.
- [ ] Test reduced motion.
- [ ] Check mobile layouts.
- [ ] Check image loading and alt text.
- [ ] Verify metadata and sitemap output.
- [ ] Confirm the hosting target supports the features being deployed.
- [ ] Test the live deployment after publishing.

---

## 22. Extending the project

The codebase can be extended in several directions without changing its core visual identity. The most useful additions are those that complete a real visitor or operator workflow rather than adding complexity for its own sake.

### A complete enquiry form

A full enquiry form could collect a visitor's name, preferred contact method, vehicle or asset type, requested service, location and a short description of the work. The form should ask only for information needed to prepare the next step. It should validate on the server, provide a useful confirmation message and create a lead record through a protected server action or API endpoint.

If photographs are accepted, define file type and size limits, store them in a controlled storage bucket and avoid placing private uploads in the public asset directory. Explain how the images will be used and retained. Make sure the form remains usable without JavaScript where practical or provides a clear fallback.

### A managed content portal

The content store and adapter interface provide a foundation for a managed content workflow. A complete portal would still need authentication, authorization, route protection, editing forms, validation, media management, publishing controls, audit history and error handling. The database schema and access policies must be created before the Supabase adapter can be used reliably.

A portal should make common content tasks safe. Editors should be able to preview a draft, publish or unpublish a record, reorder a collection and recover from validation errors. High-risk fields such as contact destinations and commercial claims should be reviewed before publication.

### Media library

A media library could centralise image metadata, alt text, dimensions, categories and storage references. It should make it clear which files are used by which pages. Replacing a photograph should not silently break several service documents. A media library also makes it easier to produce responsive derivatives and remove unused assets.

### Customer maintenance records

A maintenance workflow could record the date of a service, the treatment applied, aftercare instructions and the recommended follow-up interval. This should be designed around a clear customer benefit and a secure data model. Do not expose vehicle-owner information publicly. Any customer portal would require its own authentication and privacy review.

### Performance reporting

A reporting layer could show enquiry volume, service interest and campaign attribution. Keep reporting focused on metrics that lead to an operational decision. Avoid collecting personal information that is not needed. Analytics should have a clear privacy notice and a documented retention policy.

---

## 23. Content writing standards

The writing style should remain precise and grounded in the actual work. A premium tone does not require inflated claims. Explain what is done, why it is done and what the customer should expect. Prefer a specific description over a broad adjective.

Use the following editorial principles when extending the service catalogue:

1. Lead with the surface or customer problem.
2. Explain the preparation required before treatment.
3. Describe the process in plain technical language.
4. Separate measurable facts from marketing language.
5. State the limits of the treatment.
6. Explain maintenance requirements.
7. Use consistent names for the same process.
8. Keep calls to action direct and useful.
9. Avoid claims that cannot be verified.
10. Review the copy from the perspective of a customer who has never purchased the service.

### Claims and measurements

Measurements should include context. A gloss-unit reading depends on the instrument, angle, surface and measurement conditions. A coating lifespan depends on preparation, exposure, maintenance and the product system. A performance improvement depends on the baseline and measurement period. Do not remove these qualifications to make a statistic look more impressive.

If a number is not supported by a reliable source or internal measurement record, do not present it as a verified result. A clearly labelled illustrative figure is different from a factual guarantee. Keep those categories separate in the content.

### Service descriptions

A good service description explains the difference between the service and a simpler alternative. For example, paint correction should explain how the surface is inspected and refined. Ceramic coating should explain the preparation and the protective behaviour. Interior restoration should identify the material and the appropriate cleaning approach.

Do not describe every service as a complete restoration. Some surfaces cannot be returned to a new condition without replacement or repair. If an inspection may reveal limitations, say so before the customer books.

---

## 24. Asset management

The project has two distinct media areas. The website's original project imagery lives under `public/work/`. The README-only animated visuals live under `assets/readme-motion/`. Keep that separation intact.

### Website assets

The public directory is intended for files that can be requested directly by a browser. Organise new project images into a subject-specific folder. Use stable file names and avoid spaces. If an asset is replaced, check every content reference that points to it.

### README assets

The README GIFs are generated from existing project photography with a subtle camera move and an editorial overlay. They are included so a repository visitor can understand the visual subjects without needing to run the application. They do not represent the exact animation timing or behaviour of the website components.

If the project photography changes, regenerate the related GIFs so that the README remains representative. Keep the animations to a small set. Four distinct visuals are enough to show the automotive and specialist service categories without making the README unnecessarily heavy.

### SVG brand marks

The brand directory contains multiple SVG variants. Use the appropriate mark for the background and intended size. Check the SVG viewBox, fill and stroke behaviour when editing. A mark that looks correct at 100 pixels may lose detail at favicon scale, so test the small icon separately.

---

## 25. Quality assurance matrix

A practical review should cover more than whether the homepage loads. Use the following matrix to check the most important user journeys.

| Area | What to verify | Expected result |
| --- | --- | --- |
| Home | Hero, navigation, service sections and CTA | Content loads and links resolve |
| Services | Published service list and ordering | Only published records appear |
| Service detail | Valid and invalid slugs | Valid pages render; unknown slugs return not found |
| Gallery | Published items and filters | Items display with useful labels |
| Comparison | Pointer and keyboard interaction | Both states can be inspected |
| Process | Timeline ordering | Stages remain readable on mobile |
| FAQ | Filtering and accordion behaviour | Answers are accessible and structured data matches |
| Contact | Telegram-oriented destination | Link is valid and opens correctly |
| Quote | Enquiry destination | Visitor has a clear next action |
| SEO | Title, description, sitemap and robots | Metadata matches the page |
| Static export | Base path and assets | Project Pages URLs load correctly |
| Data adapter | File and Supabase selection | Expected adapter is selected and errors are visible |
| Accessibility | Focus, labels and reduced motion | Main tasks work without a mouse |
| Performance | Image dimensions and loading | No unnecessary large assets or layout jumps |

The matrix is a starting point. Add a row whenever a new interaction or integration is introduced. If a feature depends on a third-party service, test both the successful response and the failure state.

---

## 26. Repository maintenance

Keep the repository understandable for the next person who opens it. A clean project structure is more useful than a large number of comments explaining obvious code. Comments should explain a decision, a constraint or a non-obvious behaviour. They should not restate the syntax directly below them.

### Dependency maintenance

Review dependency updates in a separate change. Check whether the update affects the Next.js build, Tailwind configuration, Motion APIs or Supabase client behaviour. Use the lockfile and run the complete quality checks after updating.

### Branches and commits

Use small commits that describe one coherent change. A content update, a visual redesign and a framework upgrade should not be mixed into one large commit unless there is a clear reason. This makes regressions easier to locate and allows a reviewer to understand the intention behind each change.

### Generated files

Do not commit `.next/`, `out/`, local `.data/` files or environment secrets. The README GIFs are intentional repository assets and should be committed. The original project photography under `public/work/` is also part of the website and should remain versioned if the repository is expected to build independently.

### Documentation updates

When a route, script, environment variable or deployment target changes, update this README in the same change. Documentation is part of the handover. A setup guide that describes a command that no longer exists wastes time and can lead to incorrect deployment decisions.

---

## 27. Design principles for future work

The website should evolve without losing its visual restraint. New pages should use the established typography, spacing, border and media patterns. New motion should clarify a transition or provide feedback. New content should explain a real service rather than adding another layer of vague positioning language.

A good visual change usually has one clear purpose. It may improve the reading order, make a call to action easier to find, make a comparison more understandable or give a specialist category the photography it needs. If a proposed effect does not improve understanding, hierarchy or feedback, it may not need to exist.

A good technical change should make the system more reliable or easier to maintain. Prefer a shared helper when several callers need the same behaviour. Prefer a direct implementation when an abstraction would add more indirection than value. Keep data validation close to the boundary where data enters the system.

A good content change should be verifiable. If it includes a measurement, confirm the measurement. If it includes a warranty or lifespan, confirm the terms. If it includes a location, confirm that the business serves it. The website's credibility depends on the difference between a well-presented claim and a defensible one.

---

## 28. Project summary

VANTACHILE brings together a premium visual identity, a broad surface-care service catalogue and a reusable Next.js implementation. The site is built to show the work, explain the process and make the next customer action clear. Its design uses photography and controlled motion to create atmosphere while keeping the content readable.

The strongest part of the project is the separation between page composition, reusable components and typed content. That structure gives the site room to grow. New services can follow the existing document model. Existing pages can share the same media and section components. The content store can use local files during development and can be connected to Supabase after the database and security configuration are completed.

The deployment workflow provides a path to publish the static marketing site through GitHub Pages. A full server deployment remains a separate target for functionality that requires persistent server execution. This distinction should remain clear as the project develops.

The README animations are generated from the repository's own project photography and are stored outside the website's public media directory. They give visitors a quick visual introduction to the work without pretending to be screenshots of a live browser session.

The project is ready to be explored, developed and refined. Before commercial launch, verify the business information, contact destinations, service claims, database setup and hosting requirements. A polished interface is only one part of a reliable website. The content, operations and customer journey need the same level of care.

---

## 29. Credits and project ownership

VANTACHILE is the project identity represented by this repository. The application structure, content model, visual components, styles and supplied media are maintained within the project. Third-party libraries retain their respective licences and ownership. Brand assets and project photography should only be reused where the repository owner has the necessary rights.

This repository is intended to demonstrate the website implementation and its visual direction. It should not be interpreted as a certification, endorsement or guarantee of any coating product, vehicle result or commercial service. Any service statement that will be used with customers should be checked against the actual business process and product documentation.

---

## 30. License

No explicit open-source license file was present in the supplied project archive. Until a license is added, assume that the source is available for review but that reuse, redistribution and commercial use are not automatically granted. Add a `LICENSE` file with the intended terms before presenting the repository as an openly licensed project.

---

<div align="center">

**VANTACHILE**

*Correct the surface. Protect the result.*

<sub>Built as a premium detailing and surface-protection web experience.</sub>

</div>
