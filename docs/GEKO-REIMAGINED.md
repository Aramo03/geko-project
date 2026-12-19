# GEKO // Reimagined

## Direction

A film-led layout gave the classroom space but made long translated titles compete with the footage. A directory-first design helped comparison but lost the people behind the school. The chosen **learning atelier** pairs a large printed name with a separate, clean frame of the real classroom. The chameleon's eye shapes the O and the 404. The tail becomes a spiral seal in the yellow of the original title card. The real logo stays in the shell. Custom CMS titles render as text.

## Short visual study

Inspected four public homepages at 1360 × 920 in a headless browser before implementation. Observations are limited to the visible composition. Consent panels obscured parts of the pages. No reference assets were imported.

| Reference | Observed | Adapt | Avoid |
| --- | --- | --- | --- |
| [RISD](https://www.risd.edu/) | A very large blue serif statement sits under a thin horizontal navigation row. | Give the institution a clear typographic voice. | A statement so tall that the action falls below the fold. |
| [It’s Nice That](https://www.itsnicethat.com/) | A centered masthead separates a strip of small identities from the feed and its index. | Separate navigation, captions and feature type by scale. | Stacking extra mastheads above the work. |
| [Pentagram](https://www.pentagram.com/) | Large adjacent crops carry the project, with a small central discipline selector and a caption at the edge. | Put a category choice directly beside its results. | Small controls or white text over arbitrary CMS photos. |
| [School of Motion](https://www.schoolofmotion.com/) | A compact label leads into a tightly stacked headline and a primary action beside media. | Put the action beside the reason to enroll. | Competing promotional bars and multiple high-intensity accents. |

## System and interaction

- Paper `#f7f6ee`, forest `#103f30`, ink `#132f26`, leaf `#c5f66a`, yellow `#ffdc57`, rules `#bdc6b9`. Local Roboto for reading, system sans for display, mono for section numbers, Georgia for reviews. Display size 2.7–8rem, section titles 2.125–5rem with separate Armenian sizing.
- Content stops at 1560px. Gutters follow 5vw, section spacing 3.25–7rem. Navigation folds at 1080px, the hero recomposes at 880 and 620px, and the path index stacks at 720px.
- **Study paths** on Home and About connects a selected category to its image and up to three matching courses using the existing nested category ID. A rule draws into the selected sheet. Click, tap or use Up, Down, Home and End. Tab reaches the course links and the complete category with comments. The catalogue carries list view and page in the URL. Enrollment preselects a real category.
- Motion uses 160/280/520ms timings and `cubic-bezier(.2,.8,.25,1)`. Native scrolling stays intact. Reduced motion removes transitions. Small screens, reduced motion and reported data saving start on a still. The local 1280 × 720 WebP comes from main.webm at 3.5s. Custom posters take precedence, the old title card is the last fallback. Playback pauses offscreen.
- No new runtime packages. Home defers the shared form until near the viewport. Route splitting and nginx policy remain intact. The two old legal links both led to the school homepage, now identified once by domain. Dedicated legal URLs require verified destinations.

## Verification

From `frontend` run `npm ci`, `npm run build`, then `node tests/geko-smoke.mjs` with Playwright Core and Chromium available. Set `GEKO_PLAYWRIGHT` to the absolute playwright-core package directory and `GEKO_CHROMIUM` to the browser executable if needed. The smoke script serves dist on loopback and intercepts API traffic, including every POST. There is no npm test script.

- Vite entry JS 468.14 → 462.53 kB, gzip 151.42 → 150.61 kB. Entry CSS gzip 9.04 → 7.46 kB.
- Chromium layout sweep covered ten route examples × three languages × 360, 375, 768, 1024, 1440 and 1920px. Inspected selected screenshots, corrected wrapping of section numbers and the language control's accessible name. Axe reported zero violations on the ten desktop samples after correction.
- Verified navigation, course views and pages, comments, contact validation and retry, event tabs and gallery, language changes, video play/pause, offscreen pause and fallback. Tested empty lists and 503 responses using browser fixtures. No claims about live content, delivery, physical devices or sustained frame rate.
- Next acceptance step is a staging run with approved CMS content, a test inbox and moderation queue, then touch and playback checks on physical devices. No local Docker or usable Django environment was available.
