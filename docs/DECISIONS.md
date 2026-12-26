# Implementation decisions and earlier measurements

## Current homepage and navigation

The hero keeps the Full Stack Engineer heading and adds one sentence about full-stack applications, backend systems and AI. The first ink drop is smaller and offset from the title. Automatic drops use lower density, especially on phones. Pointer input retains full-strength ink. The first screen links directly to projects, the résumé, GitHub and contact. The summary sits on its own patch of paper so ink never covers it. Once the page scrolls, the search and menu controls sit in a solid bar and text passes beneath it.

The hero summarizes skills and interests. One line about the role Aadarsha wants and the employment history precede Selected Work, which features FormFlow, LectureIQ and GRN Visualizer. Short screens, phones and reduced motion use a stacked list. Projects lists five case studies. E-Learn Nepal is marked `hidden` and the Creations gallery is switched off by `showStudies`. Both records stay in the source.

GRN Visualizer is the last of the five case studies at `/projects/gene-networks/`. The retired `/projects/protein-structures/` route forwards old bookmarks with an HTTP redirect on Next.js and an immediate HTML refresh on GitHub Pages. The exported page also includes a canonical link, a noindex directive and a manual link. Only the current project record feeds the list, search, sitemap and next-project navigation.

The measurements below use Chromium with motion enabled, after fonts load. The first job is measured from the top of the document to the first employment row. The Experience link also opens the full work history directly.

| Viewport and build | Project section height | First job position |
| --- | ---: | ---: |
| 1366 × 768, previous release | 13.25 screens | 18.43 screens |
| 1366 × 768, revised export | 3.25 screens | 6.86 screens |
| 390 × 844, revised export | 1.95 screens | 4.99 screens |

Both menus have six direct links in the same order. About links to Journey. About and Experience link to Education & Credentials at `/certifications`. Research connects the Kathmandu University study to applied work on LectureIQ. Blog retains `/blogs`. Contact still opens a local email draft.

## LectureIQ evidence

[The project record](../src/content/case-studies.ts) supplies the cover, summary and team source. [The case study details](../src/content/lectureiq.ts) link Aadarsha’s contributions to individual commits and describe indexing, retrieval and playback.

The [30-second silent recording and two screenshots](../public/lectureiq/) show the unmodified [portal at commit d255af3](https://github.com/Deepak878/LectureIQ/tree/d255af31ef312518563d3cd8cb6feb7db98453de) with local sample slides, a synthetic transcript and a saved `/search` response from the evaluation. The recording demonstrates navigation and playback. It cannot establish search latency.

The [retrieval check](../benchmarks/lectureiq/README.md) compares the web app’s reranking with vector search alone. The expected passage appeared in the first three results for 20 of 24 questions with reranking and 24 of 24 with vector search alone. These figures apply to one synthetic lecture. For the question shown in the demo, reranking moved the expected passage from first to second place. Aadarsha’s own copy of LectureIQ no longer uses the reranker, while the team repository still does. A rerun without it reproduced the vector search rankings exactly.

## Original reference measurements

The original design study started from a public GitHub profile. This portfolio has independent history. The reference was measured in Chromium, and the original captures remain in the ignored `audit/` folder. The following table documents the earlier design. Its spacing, scroll distances and ink coverage predate the current homepage.

| Property | Estimate | Original observation |
| --- | --- | --- |
| Gutter | 4vw | 20px minimum, 4vw, 56px cap at 1920 |
| Header | 40px top | 18–40px at 3vw. Mark 18–22px. Desktop gap 44px, smaller desktop 32px |
| Hero | 153px, 11.33vw | 150.976px at 1348, 200px at 1920, 49.14px at 390. 11.2vw desktop, 12.6vw phone |
| Hero bounds | y380–620 | h1 line boxes 377–637, visible ink about 387–624. 385–470 at 390. White foreground with difference blending |
| Small controls | 400 | 500 for labels, 11px metadata and scroll, 12px navigation, 13px action links. Hint is 12px regular |
| Mobile | Menu | 36px orb and two-line icon, hint above metadata. The numbered menu replaces the header |
| Intro | 44px | 43.136px, 27ch, centered. 24px left aligned on phone. 190vh, 155vh below 600px |
| Featured work | 71px, 1.9:1 | 70.096px. Preview is 16:10, 54vw by 33.75vw, center at 52vh. Six items fill 1325vh including sticky viewport. List below 861px |
| About | 153px | Same as hero desktop. Portrait 32vw, aspect 4:5. Biography 16/24.32 and 15/24.75 |
| Experience | 57px | 56.616px. 68px rows. Role 18px medium, date 12px regular, organization 15px regular |
| Internal heading | 87px | 86.272px, 6.4vw capped at 100px |
| Footer | repeated mark | 24px mark, 11px contact labels, 15px details, 12px lower links |
| Initial effect | small disturbance | Ink covers a substantial central area, especially on phone. Paper is the initial theme |

The reference included filters on the mobile homepage. This portfolio keeps filters on the Projects page, uses native scrolling and supports reduced motion. Search and contact drafts stay in the browser.

## Content from the two CVs

The newer CV supplies contact details, education and employment dates, the Research Engineer title and the base for the downloadable résumé. The older CV adds E-Learn Nepal, the research methods, undergraduate coursework and tools. The two versions disagree on the research title, the final month of the bachelor’s degree and reported improvements in usability. The website uses Research Engineer and May 2023, and leaves out conflicting percentages. Neither CV names a current employer.

Aadarsha confirmed Raleigh-Durham, NC as the current location and supplied a screenshot of Wright State courses. The six selected subjects cover AI, data science, search, distributed systems and algorithms, including work with biological data. The website and résumé use shortened subject names. Both source CVs remain unchanged.

The default catalog has five public case studies. Three describe projects, one covers work at Procit B.V. and one covers usability research at Kathmandu University. FormFlow is an independent implementation with synthetic data. Its browser demo uses local storage, while the downloadable app uses Spring Boot and PostgreSQL. About uses the supplied illustrated portrait. The two degree graphics are labeled education summaries. Official scans and verification links were unavailable. The separate demo catalog retains the sample viewer with multiple pages.

## Skills and résumé

The technology list comes from Aadarsha's update. Ansible and SQL are separate entries. The homepage features a shorter selection, and the local search opens the matching category on About. Project and job descriptions only attribute tools supported by the supplied work history. Academic records use CGPA.

The [LaTeX source](../resume/Aadarsha-Thapa-CV.tex) places each rule below a complete heading with explicit vertical space on both sides. The one-page US Letter PDF uses clickable LinkedIn and GitHub labels so the portfolio address and email fit on the same line and remain readable in print.

## Earlier motion and layout calibration

These observations describe the original six-project homepage. The current introduction scrolls with the page. Desktop scroll travel now includes an initial 15% of a screen height plus 70% for each featured project. Use the earlier scroll positions below only to interpret archived captures.

| Area | Observation and implementation |
| --- | --- |
| Header | The roll takes 450 ms with an 18 ms stagger and cubic-bezier(.16,1,.3,1). The mobile menu opens in 620 ms with cubic-bezier(.32,.72,0,1). Links take 520 ms and start at 180 ms with a 55 ms stagger. Escape closes immediately. The scrolled desktop button opens a full-screen menu here, per the brief. The reference expanded inline in the desktop run. |
| Hero | The reference occasionally shows scrambled letters during a role change. Local roles move behind a mask every 6.2 s. The accessible name stays fixed. The initial ink footprint was reduced after comparing the desktop and phone stills. A 3 px stationary texture at opacity .027 approximates the paper grain. |
| Ink | A velocity field, pressure projection, vorticity and a higher resolution pigment buffer share the GSAP ticker. The observed reference responded in roughly 25–75 ms after sustained movement. A click stayed dark for roughly 1.5 s and faded over about 3 s. The local shader targets a similar lifetime. The initial disturbance lasts longer. The footer uses 28% opacity. |
| Read-in | At 1348 × 936 the sticky text runs from scrollY 936 to 1778. The minimum observed word opacity was .14. The first word leads, followed by the remaining words. Higher contrast and forced colors leave all words visible. The intro size caps at 48 px. |
| Work | At 1348 × 936 the section begins near 2714 and spans 12402 px. After an initial quarter viewport, each item gets two viewports of travel. A selector targets 57% of its item. The first and third reference destinations were 4015 and 7759 px. The project copy enters over 780 ms with delays of 160, 250 and 340 ms. The first progress rule starts half full. Exact transition thresholds varied with scroll settling. |
| Images | The project ripple runs on demand and settles in roughly 1.36 s. The image beneath remains available if WebGL is blocked. The portrait develops with a grayscale contrast and opacity animation, then responds to pointer movement with a local wash. The portrait effect runs without a second simulation. |
| Lower sections | The skills strip measured about 39 CSS px/s with WebGL disabled. Each track uses its measured width to maintain that speed. On wide screens the portrait caps at 440 px and the about and experience content spans at most 1320 px. The featured title caps at 92 px. |
| Credentials | At 1348 px the heading starts at y231.25, the filters at y526.97 and the first preview at y665.97. The heading size is 86.272 px and the card title is 20 px at weight 500. The two academic categories require fewer filter rows on mobile. A single preview omits paging controls. |

## Earlier verification and limits

The local captures use the same Chromium dimensions as the public comparison. Round zero holds the reference. The first three rounds focus on the individual homepage phases. Round four includes the full demo flow. Round five starts the CV comparisons. Later captures check corrections to the ink, typography, motion, viewer and wide layout. See the ignored `audit/round-N/report.md` files, the viewport WebM files and `audit/timings.md` for the raw comparisons and pre-correction motion measurements.

The tests cover seven widths, keyboard interaction, focus return, preferences, MDX, filters, direct routes, PDF access, search, a missing route and WebGL fallback. The isolated tests also exercise absent sections and zero, one and very long project titles. The clipboard is intercepted in the browser tests. No outbound inquiry was sent.

### Earlier CV build measurements

The comparison and Lighthouse figures below predate the full-stack shortcuts, fixed role and grouped skills. They document the earlier calibration.

The full round eight comparison used the original reference with a second phone pass for the portrait, experience, writing, footer and credential grid and viewer. The second pass waited longer after wheel corrections because Chromium had sometimes stopped hundreds of pixels above those sections. The original frames remain in round zero. Round nine repeats the inner-page checks. Each homepage phase has a dedicated earlier round and five shared passes. The inner pages have six comparison runs starting at round four. Some early captures timed out or covered a subset of the interactions.

| Viewport | H1 x, y | H1 width × height | Intro font | Initial masked difference | First work difference | Credentials header difference |
| --- | --- | --- | --- | --- | --- | --- |
| 1348 × 936 | 53.91, 376.91 | 1240.19 × 259.66 | 43.136 px | 0.362% | 1.733% | 3.478% |
| 1920 × 1080 | 56, 411.86 | 1808 × 344 | 48 px | 5.326% | 1.626% | 3.031% |
| 390 × 844 | 20, 384.88 | 350 × 84.5 | 24 px | 2.467% | 5.897% | 4.905% |

All three H1 and intro boxes matched the reference to the recorded precision. The first work preview differed vertically by 0.01 px at 1348 and 0.02 px at 1920. Its desktop width and height matched both times. On mobile the first preview sits 110 px higher because the filters are on the project index. The mobile degree preview starts 48 px higher because its filters wrap to fewer lines. These differences are intentional. Overall 53 of 65 masked comparisons were below 5%. This count measures pixels only. Real text lengths, menu behavior, theme blending, changing roles and differing numbers of records all affect the result.

After recalibration the first and third selectors landed at 4015 and 7759 px in the desktop check. The skills band moved at 38.6 px/s over a 1.5 s sample with WebGL disabled. The mobile panel and link durations matched their samples. The letter roll matched both duration and stagger. The intro showed 1, 6, 12, 18 and 24 fully opaque words out of 25 at the five scroll samples. The last sample was 1 px short of the end and the final word had reached .986 opacity.

### Earlier test and Lighthouse results

The full-stack update passed ESLint, Next type generation, TypeScript, seven content tests, the production build and twenty Chromium tests. Checks include the homepage links at seven widths, group search, the shared location, education, reading the page before hydration and increased contrast. Local captures at 390, 1348 and 1920 px also checked the skills link and résumé download.

| Local production homepage | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| Desktop | 100 | 96 | 100 | 69 |
| Mobile | 91 | 96 | 100 | 69 |

These are single Lighthouse runs. An earlier build measured 95 for mobile performance. The comparison is sensitive to load. Lighthouse flagged low contrast on the words awaiting their scroll reveal. Increased contrast, forced colors and motion off leave those words fully visible. The SEO failure is crawlability. The preview intentionally blocks indexing until a real public URL is configured with demo mode off. Recheck the deployed origin after configuring it.

These are Chromium measurements including software WebGL and touch emulation. Physical phones, native Safari, Firefox, production hosting, container startup and a real email client remain unverified. A live role transition, the number and length of records, and differences in scroll settling affect the pixel comparisons. In particular the mobile reference sometimes stopped above the requested lower section. A broad selector also found unrelated offscreen dialog and grain elements. The reports retain these raw readings. The later reports add opaque sRGB ΔE76 and checks for matched timing groups. Blended pixels, every animation frame, GPU behavior and exact easing during scroll remain visual estimates. Some stages exceed tolerance.
