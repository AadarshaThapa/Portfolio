# Aadarsha Thapa’s portfolio

[Live site](https://aadarshathapa.github.io/) · [LectureIQ](https://aadarshathapa.github.io/projects/lectureiq/) · [GRN Visualizer](https://aadarshathapa.github.io/projects/gene-networks/) · [Résumé (PDF)](https://aadarshathapa.github.io/Aadarsha-Thapa-CV.pdf)

I built this site with Next.js, React and strict TypeScript. It publishes to GitHub Pages as static HTML, with local MDX articles, interactive WebGL2 effects and client-side search.

## Explore the code

- **Search.** The [index builder](src/lib/search.ts) collects public pages, projects and articles at build time. The [search dialog](src/components/Search.tsx) matches queries locally, so search works without a backend.
- **Project navigation.** The [Selected Work component](src/components/Work.tsx) supports keyboard navigation and a stacked layout for small screens and reduced motion. [Playwright tests](tests/grn.spec.ts) follow a project from the homepage, search and a retired URL to the same case study.
- **Rendering.** The [ink effect](src/effects/ink.ts) runs in WebGL2. [Fallback tests](tests/fallback.spec.ts) check that the introduction and project links work with JavaScript disabled.
- **LectureIQ evaluation.** The [retrieval check](benchmarks/lectureiq/) includes a synthetic lecture, 24 labeled questions and a Python script for comparing vector search with cross-encoder reranking.

## Run locally

To edit the content, start with [profile.ts](src/content/profile.ts) and the [content guide](CONTENT-GUIDE.md). Set `demoMode` to true to load a separate example catalog.

Use Node 24 LTS or a compatible newer Node version and npm. On Windows, use `npm.cmd` and `npx.cmd` if PowerShell blocks the .ps1 wrappers.

```sh
npm ci
npm run dev
```

Open [the local homepage](http://localhost:3000). To run the production server, stop the development server first and use the following commands.

```sh
npm run build
npm start -- -H 127.0.0.1 -p 3000
```

The development and production builds use webpack. Fonts, the PDF and artwork are local. Rebuild after changing data, flags or MDX because the pages and social preview are generated at build time. Dates use UTC calendar months. Ongoing durations and the copyright year refresh on rebuild.

## Update the résumé

Edit [the LaTeX source](resume/Aadarsha-Thapa-CV.tex), then run `npm run resume:build` from the repository root. The command uses a local `pdflatex` installation with Latin Modern, geometry, xcolor and hyperref. On Windows it uses MiKTeX with automatic package installation disabled.

The script compiles twice and checks for a single page, missing characters and overflowing boxes before updating the website download in `public/` and a standalone copy in `output/pdf/`. Check the page visually and commit the source and the public PDF together. The website build uses the committed PDF and requires no TeX installation.

## Check a change

```sh
npx playwright install chromium
npm run lint
npm run typecheck
npm run test:content
npm run build
npm test
```

The browser tests reuse a server on port 3000 or start a development server. Run `npm start` in a second terminal before `npm test` to test a specific production build. Set `TEST_ORIGIN` when testing a different local port. Test clipboard writes are intercepted inside Chromium. The tests never send an email.

- The isolated tests render both content modes, missing information and zero, one and long-title projects. They also check search and structured data.
- Browser tests cover keyboard use, desktop and mobile navigation, the project stage, content routes, filters, the viewer, the résumé, MDX, draft validation, themes, reduced motion and a WebGL-disabled browser.
- The width checks cover 360, 390, 768, 1024, 1348, 1440 and 1920 CSS pixels. Mobile emulation uses a touch-enabled 390 × 844 context at device scale 2.

## Homepage and navigation

The hero links to projects, résumé viewing and download, contact, GitHub and skills. A short introduction leads into Experience, three featured projects, skills, About and recent writing. [Projects](https://aadarshathapa.github.io/projects/) has six case studies, category filters and the Creations gallery.

## FormFlow

The [case study](src/content/case-studies.ts) describes an independent Java and React project. The [source archive](public/formflow/source.zip) includes the Spring Boot API, PostgreSQL migrations, browser client, tests, deployment workflow and reproduction instructions. Extract it and follow its README to run the full application. The separate browser demo in `public/formflow/` uses synthetic data and local storage. Rebuild it with `npm ci` and `npm run build:demo` in the extracted `frontend` directory. Copy that build's `dist` contents to `public/formflow` and keep the source ZIP in sync.

Desktop and mobile menus link directly to About, Experience, Projects, [Research](https://aadarshathapa.github.io/research/), Blog and Contact. About links to Journey. Both About and Experience link to Education & Credentials. Existing addresses for `/blogs`, `/journey`, `/certifications` and `/creations` still work.

The initial document has usable text and links. A short head script reads local theme and motion preferences before paint. On a first visit, Paper is selected and the operating system controls reduced motion. The menu and search use modal dialogs. The orb matches terms against a local index of page titles, summaries, technology names and tags.

The homepage uses native scrolling, CSS sticky positioning and GSAP ScrollTrigger. Short or narrow screens and reduced motion use a stacked project list. WebGL loads after paint and renders on the GSAP ticker. Automatic ink drops are translucent, with a smaller opening splash on phones. Pointer input keeps its full strength. Text and project images remain available when WebGL is blocked.

## LectureIQ

Edit the project summary and artwork in [case-studies.ts](src/content/case-studies.ts). [lectureiq.ts](src/content/lectureiq.ts) contains the contribution links, architecture, demo transcript, screenshot descriptions and evaluation notes.

The [30-second silent demo and two screenshots](public/lectureiq/) show the unmodified [LectureIQ portal](https://github.com/Deepak878/LectureIQ/tree/d255af31ef312518563d3cd8cb6feb7db98453de) with local sample slides, a synthetic transcript and a saved `/search` response from the evaluation. The [retrieval check](benchmarks/lectureiq/README.md) explains how to reproduce the ranking comparison and what the results cover.

## Visual comparison

The [decision log](docs/DECISIONS.md) separates the current design from the original reference measurements. Old captures predate the shorter homepage and direct navigation. Captures are local, ignored by Git, Vercel and Docker. Pass the public comparison origin at runtime. Keep its screenshots and metrics outside the deployed app.

```sh
npm run audit:visual -- "https://YOUR-REFERENCE-ORIGIN" 0 1234
npm run audit:visual -- "http://127.0.0.1:3000" 1 1234
```

The second argument is a new round number. The third selects one or more groups, with 1 for the shell, 2 for work, 3 for lower sections and 4 for the inner page checks. A fourth argument such as `1348,390` narrows the viewports. Use the same widths in both runs. The harness captures Chromium videos, screenshots, DOM metrics and pixel differences under `audit/round-N`. A report needs a reference run in round 0. Inspect the unmasked captures to review animation, text changes and artwork.

Set `REFERENCE_ROUND` to compare against a different saved baseline. Set `PARALLEL_AUDIT=1` to run local viewports concurrently. For timing and Lighthouse measurements, run one browser at a time on an idle machine. The last full comparison is in `audit/round-8/report.md` on the original workstation.

## Before going live

1. Review [the checklist](CONTENT-GUIDE.md#before-publishing), including the downloadable PDF, email and outbound links. If the domain changes, update the link in the LaTeX source and run `npm run resume:build`.
2. Keep `demoMode` false. The Pages build sets `NEXT_PUBLIC_SITE_URL` for the public site. Other builds use this variable when supplied. An empty site URL or demo mode disables indexing, the sitemap and structured data.
3. Test the final URL, social previews, keyboard controls, copy actions, direct links and 404. The form prepares a message for the visitor’s own email app. Only the visitor can send it.

## GitHub Pages

The editable source lives in [AadarshaThapa/Portfolio](https://github.com/AadarshaThapa/Portfolio). The [Pages repository](https://github.com/AadarshaThapa/aadarshathapa.github.io) serves only the exported files on its `main` branch. Source pushes and site releases are separate.

Run `npm run build:pages` to create `out/` for the public address. The script sets the canonical origin, enables static export, fixes Windows prefetch paths and includes `.nojekyll` for the Next.js assets. To publish an update, copy the complete contents of `out/`, including `.nojekyll`, into a separate checkout of the Pages repository. Review the changes, remove obsolete generated assets there and commit and push to its `main`. Check the Pages deployment and open a project directly after it completes.

Use `npm run build` again before running `npm start` locally. Both build commands use the same Next.js build directory.

## Vercel

Push the reviewed source to your own Git repository. Import it as a [Next.js project on Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs), select the project root, use npm and the build command `npm run build`, and keep the framework’s output directory. No keys are required. Check the preview before assigning your domain. Set `NEXT_PUBLIC_SITE_URL` and rebuild for the final hostname.

## AWS

A [Dockerfile](Dockerfile) is included for a Node deployment on Amazon ECS with Fargate. The commands below assume a Linux container runtime and a private ECR repository named `portfolio`. Hosting and registry charges can apply. No resources have been created.

```sh
docker build --platform linux/amd64 -t portfolio:local .
docker run --rm -p 3000:3000 portfolio:local
```

After verifying the container, use your AWS CLI profile and replace the example values in this POSIX shell snippet.

```sh
REGION=us-east-1
REGISTRY=YOUR_ACCOUNT_ID.dkr.ecr.$REGION.amazonaws.com
TAG=$(git rev-parse --short HEAD)
aws ecr get-login-password --region "$REGION" | docker login --username AWS --password-stdin "$REGISTRY"
docker tag portfolio:local "$REGISTRY/portfolio:$TAG"
docker push "$REGISTRY/portfolio:$TAG"
```

Follow the [ECR push instructions](https://docs.aws.amazon.com/AmazonECR/latest/userguide/docker-push-ecr-image.html) and [Fargate setup guide](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/getting-started-fargate.html). Create a Linux x86-64 task definition using the tagged image, the task execution role for image pulls, and container port 3000. Create a service behind an HTTPS application load balancer. Use an IP target group with `/` as the health check and allow traffic to port 3000 from the load balancer security group. Point DNS at the load balancer and verify the domain. Roll back by selecting a previous task definition revision.

## Static export

For another static host, set `NEXT_PUBLIC_SITE_URL` to its HTTPS origin before running `npm run build:pages`. This targets the root of a domain. The export uses directory indexes, local images at their original size, the known project and article slugs, a static social image and a custom 404. Serve `index.html` for directory requests and use `404.html` for unknown URLs. Rebuild for each content change.
