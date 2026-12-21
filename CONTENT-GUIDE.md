# Editing the portfolio

Start in [src/content/profile.ts](src/content/profile.ts). Search for `export const profile`. The site opens with Aadarsha’s CV material and `demoMode = false`. Set that flag to true to see the fictional preview with six different projects, five example roles, twelve sample credentials and three example posts. Switch back to false and rebuild before publishing.

The profile combines the two supplied CVs. The more recent version supplies the research title, education dates, public email and social links. The older CV adds E-Learn Nepal, research and tools. The [one-page résumé](resume/Aadarsha-Thapa-CV.tex) also includes the updated technical skills, Raleigh-Durham location and selected Wright State coursework. Both source CVs remain unchanged.

## First edits

1. Check `firstName`, `lastName` and `roles`. A single pair of lines such as `["Full Stack", "Engineer"]` keeps the headline steady. If you add more pairs, the first still supplies the accessible heading. The `position` line highlights core technologies and links to the full skills list. Projects, résumé and GitHub shortcuts appear when their data is present.
2. Set `currentLocation` at the top of the file. It feeds the biography, homepage, contact page, footer, search and site description. Edit the values on the right of each `demoMode ? example.field : value` expression. The final value is the one shown on the CV site. Keep optional fields empty when they do not apply. Update the PDF separately when changing your location or coursework.
3. Review the drafted `pitch`, two `bio` paragraphs and optional `journey` chapters. The pitch works best at roughly 25–45 words. Use `**double asterisks**` around a short phrase for emphasis in paragraphs and project summaries. Keep the pitch plain.
4. The Pages build supplies `https://aadarshathapa.github.io` as `NEXT_PUBLIC_SITE_URL`. Override that environment variable for a different host. Check canonical URLs, the sitemap, the résumé link and social cards when changing the origin.

## Content map

All paths in this table are relative to [src/content](src/content). Add personal details here once and both the home page and internal routes can reuse them.

| Area | File | Fields and behavior |
| --- | --- | --- |
| Wordmark, hero, introduction | [profile.ts](src/content/profile.ts) | `firstName`, `lastName`, `roles`, `position`, `company`, `location`, `pitch`. The full name comes from the two name fields. |
| Home biography, /about, /journey | [profile.ts](src/content/profile.ts) | `portrait`, `bio`, `journey`. Each chapter has a unique `title` and a `body`. Separate paragraphs within a body with `\n\n`. |
| Footer, contact and social links | [profile.ts](src/content/profile.ts) | `email`, `socials`, `location`, `resume`, optional `credit`. Use `{ label, href }` for a link. Use labels such as `LinkedIn` and `GitHub`. An empty array hides social actions. |
| Header, full menu and Showcase | [navigation.ts](src/content/navigation.ts) | Edit the `navigation` and `showcase` arrays. Keep the empty Showcase destination for the submenu. Preserve the other route paths when changing labels. |
| Home headings, controls, search and interaction hints | [labels.ts](src/content/labels.ts) | Edit `words` and `hints`. The Paper and Champagne hints are separate. `words.description` is the default metadata description. |
| Internal headings, 404, filters and viewer | [inside-labels.ts](src/content/inside-labels.ts) | Edit `headings` and `inside`. `muted` is the secondary phrase in a heading. |
| Contact form and privacy | [inside-labels.ts](src/content/inside-labels.ts) | `inquiry` controls the form fields, project types, subject and feedback. `privacy` contains the policy paragraphs. Review them if hosting, tracking, mail or storage changes. |
| Selected Work, /projects and case studies | [projects.ts](src/content/projects.ts) | Edit `caseStudies` in [case-studies.ts](src/content/case-studies.ts). `projects.ts` holds the type and demo records. `slug` supplies the permanent URL. Numeric `featuredOrder` controls the home, index and next-project order. Omit it for an index-only item. Those items follow the featured work in file order. `categories` supplies filters. |
| Skills, search and /about | [skills.ts](src/content/skills.ts) | Add a group with a unique `id`, a `title` and a list of `items` in `published`. Search links to `/about#skills-<id>`. Choose a shorter list for the homepage marquee in `featured` using the same spellings. Only list a tool under an employer or project when you used it there. |
| Experience and studies | [experience.ts](src/content/experience.ts), [education.ts](src/content/education.ts) | Add to `history` or `studies`. A blank start date with a known end month is supported for education. Set a stable `id`, `role` or program, `organization`, `start`, optional `end`, `highlights`, `tools` and optional `href`. Omit `end` for an ongoing role. |
| /creations | [creations.ts](src/content/creations.ts) | Add `id`, `title`, `date`, `description`, `cover`, `tools` and optional `href` to `studies`. |
| /certifications | [certifications.ts](src/content/certifications.ts) | The two education summaries use data from education.ts and graphics in public/art/graduate.svg and undergrad.svg. Update their lettering when changing a degree. Add independent credentials to `published` and update the page heading as appropriate. The first image in `previews` is the grid thumbnail. Extra images appear in the same viewer. An empty list hides the viewer action. `document` and `verify` are optional. |
| Latest writing, /blogs and individual posts | [posts/](src/content/posts) | Use one local `.mdx` file per post. Omit `demo: true` for CV mode. The filename without its extension is the URL slug. Dates determine order. The homepage uses the three most recent posts. |
| Dates and durations | [dates.ts](src/content/dates.ts) | Use ISO dates like `2025-07-23`. Durations include the start and end calendar months. Dates display in UTC. |

Keep IDs and slugs unique. Prefer lowercase letters, digits and hyphens for slugs. Changing a slug breaks existing bookmarks. Reuse the exact spelling of a category or tag to group related entries. Counts, selectors, dates and durations come from the records.

The orb uses [a local search index](src/lib/search.ts) assembled from page names, visible content, article tags and project tools. Check the results after renaming routes or categories. [Structured data](src/components/Schema.tsx) requires a configured site URL and demo mode off.

## Images and files

Copy images into `public/art/`. Write paths from the public root, so `public/art/walk.webp` becomes `/art/walk.webp`. A same-origin image works with the project ripple and Next.js image optimization. Keep important content near the center when a cover appears in different crops.

| Use | Supplied dimensions | Editing advice |
| --- | --- | --- |
| Portrait | 895 × 1120 | The homepage and About page share `public/art/dp.webp`. Use a 4∶5 image and update `portrait.src` and `portrait.alt` in the profile. |
| Default link preview | 1200 × 630 | `src/app/social.png/route.tsx` pairs `src/app/social.png/portrait.svg` with the name and first role from the profile. Preview it at [`/social.png`](http://127.0.0.1:3000/social.png). The browser tab uses `src/app/icon.svg` separately. |
| LectureIQ | 1900 × 1000 | The cover and sample transcript are `cv-lecture.svg` and `cv-lecture-detail.svg`. The optional `socialImage` field selects `lectureiq-share.png` for sharing sites that require a raster preview. |
| Project covers, gallery, creations and posts | 1900 × 1000 | Keep the subject within the central 1600 × 1000 for 16∶10 previews. Project and post covers also serve as social previews. |
| Credential pages | 1600 × 1000 | Supply a sharp image for zoom. Use the full document in the viewer. Redact private details before saving the file. |
| Résumé and credential documents | PDF | Edit [the LaTeX source](resume/Aadarsha-Thapa-CV.tex). Run `npm run resume:build` to refresh the public download and a separate copy in `output/pdf/`. Change `profile.resume` if you change the path. |

Provide descriptive alt text for each image. Use a new filename when replacing a heavily cached asset. Anything under `public/` can be requested directly, including unused files.

## Sample entries

These examples describe a fictional study. Replace the text, links and files before exposing them publicly. Keep `demo: true` on examples. Omit that property on your real entries.

### Project

```ts
{
  slug: "walking-map",
  title: "Walking Map",
  featuredOrder: 7,
  categories: ["Web", "Maps"],
  role: "Design",
  status: "Concept",
  summary: "A **printable route** for an afternoon walk.",
  cover: { src: "/art/northline.webp", alt: "Mountain trail guide at sunrise" },
  gallery: [],
  stack: ["SVG"],
  links: [],
  timeline: "Two weeks",
  sections: [
    { title: "Context", body: "A walker needs a route that works offline." },
    { title: "Decision", body: "A single sheet holds the route and return times." },
  ],
  demo: true,
}
```

Use the longer existing case studies as a guide for responsibilities, architecture, tradeoffs and outcomes. Include only outcomes you can support.

### Credential

```ts
{
  id: "route-study",
  title: "Maps & Wayfinding",
  issuer: "Sample Design School",
  date: "2025-06-09",
  category: "Visual design",
  description: "An exercise in route comparison.",
  previews: [{ src: "/art/cert-maps.webp", alt: "Sample wayfinding certificate" }],
  demo: true,
}
```

### Article

Create `src/content/posts/reading-a-route.mdx`. Include the opening and closing lines around the metadata. Use trusted local MDX only.

```mdx
---
title: "Reading a route"
date: "2025-06-10"
excerpt: "A shared scale makes two trails easier to compare."
cover:
  src: "/art/northline-detail.webp"
  alt: "An elevation chart for a ridge walk"
tags: ["Maps", "Design"]
demo: true
---

Start with the walk you know best.

## A common scale

Draw the second route beside it using the same units.
```

Second-level headings populate the table of contents. Add a language after the opening backticks of a fenced code block for syntax highlighting. Related articles use shared tags. [The post loader](src/lib/posts.ts) estimates reading time at 220 words per minute, rounded up.

## Before publishing

- [ ] Keep `demoMode` false. Review the three newly drafted notes, their dates, all six case studies and the illustrated education summaries. They are new writing and artwork for this portfolio. Demo assets remain in public/art until removed.
- [ ] Confirm the first role, all names, dates, qualifications, responsibilities and links. Remove any link to a demo case study. Check that private details have been removed from previews, PDFs and file metadata.
- [ ] Set `siteUrl`, review the site description and inspect social previews, canonical URLs, sitemap and robots output. Both demo mode and a blank site URL turn indexing off.
- [ ] Verify the recipient in a local draft and test the copy alternative. The form opens an email app. The visitor sends the draft there. No delivery service is configured.
- [ ] Check both themes, reduced motion, keyboard navigation, long titles, small screens and image crops. Try copying a link or email on localhost or HTTPS.
- [ ] Run `npm run lint`, `npm run typecheck` and `npm run build`. Follow [README.md](README.md) for tests and deployment. Review the production build before making it public.
