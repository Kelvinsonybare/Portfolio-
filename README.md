# Kelvin Sonybare — Portfolio

Personal portfolio for Kelvin Sonybare, Product Designer & Design Engineer.
Next.js (App Router) · React · TypeScript · Tailwind CSS v4 · Lucide · Vercel.

Requirements live in [`PDR.md`](./PDR.md), the source of truth for scope and design decisions.

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build (all pages statically generated)
npm run lint         # type-check
npm run check:content  # lists every TODO placeholder still in the content
```

## Where things live

| Path | What it is |
| --- | --- |
| `src/content/site.ts` | Name, email, socials, hero copy, capabilities, experience, about copy |
| `src/content/projects/*.ts` | One file per case study; registered in `src/content/projects/index.ts` |
| `src/lib/types.ts` | Content types and the list of project categories |
| `src/lib/projects.ts` | Queries: published, featured, related, by slug |
| `src/lib/metadata.ts` | Per-page title / description / canonical / Open Graph |
| `src/styles/globals.css` | Design tokens (colours, type scale), light + dark themes, motion |
| `src/components/` | `layout/`, `navigation/`, `sections/`, `projects/`, `ui/` |
| `public/resume/kelvin-sonybare-resume.pdf` | Resume — replace the file, keep the name |
| `public/images/projects/<slug>/` | Project images |

## Adding or editing a project

1. Copy an existing file in `src/content/projects/`, rename it, and edit the fields.
2. Add it to the array in `src/content/projects/index.ts`.
3. `published: false` hides a draft everywhere (pages, routes, sitemap). `featured: true` puts it on the homepage. `order` controls sort order.
4. Add images under `public/images/projects/<slug>/` and reference them:
   ```ts
   cover: { src: "/images/projects/payedge/cover.jpg", alt: "…", width: 2400, height: 1500 },
   ```
   Without a `cover`, a generated typographic cover is shown using `tint`.
5. Optional `gallery` images render after the case study in a two-up grid.
6. Case-study `sections` are flexible: each can have any mix of `body`, `list`, `callout` and `images` (`imageLayout: "full" | "grid"`). Include only the sections a project needs.

## Before launch

Any content string that starts with `TODO` renders on the site with a dashed accent
marker, so unfinished copy is obvious in the browser. Run `npm run check:content` to list them all. Every `TODO` must be replaced with real information:
the email address, social URLs, location, experience, the three case studies, and the resume PDF.
Do not publish projects without permission to show them, and do not add outcomes or metrics that can't be backed up.

## Deploying to Vercel

1. Push this repository to GitHub and import it at vercel.com/new (framework is detected automatically).
2. Set the environment variable `NEXT_PUBLIC_SITE_URL` to the live URL (currently `https://kelvinsonybare.vercel.app`; update it if you add a custom domain). It drives canonical URLs, the sitemap and social previews.
3. Add the custom domain under Project → Settings → Domains and follow the DNS instructions.
4. After deploying, check `/sitemap.xml`, `/robots.txt`, and paste a page URL into a social-preview checker to confirm the Open Graph image.

## Notes

- Theme follows the system by default; the toggle stores an explicit choice in `localStorage` (`ks-theme`). An inline script applies it before paint, so there is no flash.
- Motion is CSS-only (plus a small IntersectionObserver for reveals) and is disabled under `prefers-reduced-motion`.
- Unknown `/work/<slug>` URLs return a real 404.
