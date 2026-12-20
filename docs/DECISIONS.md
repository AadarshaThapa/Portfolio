# Calibration and implementation decisions

The supplied repository is a GitHub profile with a README, assets and workflow directory. The workspace was empty. This project has independent history. No upstream code, remote, personal copy, font files, or artwork were imported. The public pages were rendered in Chromium. Measurements, screenshots, and videos remain under ignored audit/. DM Sans is supplied by Fontsource through next/font/local.

## Phase 0

| Property | Estimate | Observed and used |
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

The brief wins on privacy, disabled motion, data safety, original content and the dedicated projects filter. This site has no consent banner, tracking, external chatbot or form backend. Empty profile links are omitted. The mobile home reference has filters, deliberately kept on the projects index here. Sticky CSS positioning with ScrollTrigger progress uses native scrolling. No separate smooth-scroll engine is required.
