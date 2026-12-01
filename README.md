https://nike-pegasus-phone-page-eight.vercel.app

# Nike Pegasus 43 phone page

**Live on Vercel:** https://nike-pegasus-phone-page-eight.vercel.app (production, deployed from `main`)

**Mobile Lighthouse on the live page, with the real product photo:** performance score **99** on 3 runs (99, 99, 99). The size grid moves **0 px**. See [Live check](#live-check-on-vercel).

> Course project for Zero University. Not affiliated with Nike. The product photo is from nike.com (a Pegasus 42, standing in for the Pegasus 43) and is used for educational purposes only.

<img src="screenshots/iphone-photo-size-tapped.jpg" alt="The live page on an iPhone with the product photo and EU 40.5 tapped: US M 7.5 / W 9, Aggiungi al carrello · $140" width="300">

A phone-first product page for the Nike Pegasus 43 (style `HV7521-001`, Black/White-Volt, $140, launch 10 December 2026). Built with Next.js (App Router) and Tailwind CSS. All sizes, stock and product details come from `data/pegasus-43.json`, the Pegasus Size and Stock Snapshot of 8 December 2026 (10 in stock, 7 low stock, 9 sold out).

## What's on the page

From top to bottom, 375 px wide:

1. **Main photo:** a real product photo in a fixed 375 × 270 box (`main-photo`), loaded with `next/image` (`fill`, `preload`, `object-cover`), with a launch pill ("ESCE IL 10 DICEMBRE", then "ESCE DOMANI", then "DISPONIBILE ORA").
2. **Name, colorway and price:** shown once, because they are the same on every row of the stock file.
3. **Size grid:** all 26 sizes as 44 × 44 buttons, 7 per row, in `display_order`, labelled with the EU size. The 9 sold-out sizes (EU 36.5, 38.5, 42.5, 44, 45.5, 48.5, 49.5, 50, 50.5) stay in their spot, greyed out and not selectable, so the grid never shifts. Picking a size shows its US size, plus "Ne restano poche" for the 7 low-stock sizes.
4. **Sticky add-to-cart bar:** enabled once a size is picked (demo only, no real cart).
5. **Tech details and reviews:** the stock file has no tech copy or reviews, so none are invented. The tech copy is marked "to add" and reviews show an honest empty state.

Code: `app/page.tsx`, `app/components/Hero.tsx`, `app/components/LaunchPill.tsx`, `app/components/SizePicker.tsx`, `lib/product.ts`.

## Prompt notes

- [`PROMPT.md`](PROMPT.md): the build prompt. It names the stock file, the order of the parts, 375 px width, 44 × 44 buttons, sold-out sizes greyed out in place, and what to hand back.
- [`LAUNCH_PROMPT.md`](LAUNCH_PROMPT.md): the Vercel launch and Lighthouse prompt. It puts the page live by pushing to `main`, checks the 8 December stock on the live page, runs mobile Lighthouse with the profile's settings, takes a phone screenshot with a size tapped, and puts the live link at the top of this README.
- [`TRACE_PROMPT.md`](TRACE_PROMPT.md): the trace prompt. It uses the profile's phone screen (375 × 812, 3x, mobile on), Slow 4G (150 ms, 1638.4 Kbps) and 4x CPU slowdown, and asks for every element that moves the size grid, when, and by how many px.
- **What changed along the way:**
  - The plan's US labels didn't fit in a 44 px button, so buttons show the EU size and the US size appears under the grid.
  - The speed lines in the placeholder became black, because Volt was nearly invisible on light grey.
  - The `data-testid` hooks and `speed-budget.json` were added for the mobile check.
  - A minimum height was added to the price line.
  - The grey placeholder was swapped for a real product photo, in the same 270 px box. The trace was then run again on the live page.

## Live check on Vercel

These were measured on 1 December 2026 on https://nike-pegasus-phone-page-eight.vercel.app, the production deployment of the "Swap the grey placeholder for a real product photo" commit.

**Mobile Lighthouse 12.8.2** used the Web Platform Slow 4G Mobile Check Profile settings: `mobile`, `simulate`, 150 ms RTT, 1638.4 Kbps, 4x CPU, 375 × 812 at 3x. The reports are in [`lighthouse/`](lighthouse/), as HTML and JSON for each run.

| Run | Score | FCP | LCP | TBT | CLS | Report |
|---|---|---|---|---|---|---|
| 1 | 99 | 0.9 s | 2.1 s | 20 ms | 0 | [html](lighthouse/run-1.report.html) · [json](lighthouse/run-1.report.json) |
| 2 | 99 | 0.8 s | 2.1 s | 30 ms | 0 | [html](lighthouse/run-2.report.html) · [json](lighthouse/run-2.report.json) |
| 3 | 99 | 0.8 s | 2.1 s | 60 ms | 0 | [html](lighthouse/run-3.report.html) · [json](lighthouse/run-3.report.json) |

In all three runs, Lighthouse reports the product photo (`main-photo`) as the LCP element. Before the photo swap, the same check on the live page scored 99, 100 and 100, with the large "43" text as LCP.

**Trace on the live page with the photo:** Chrome DevTools at 375 × 812 (3x, mobile, touch), Slow 4G and 4x CPU slowdown, on a cold load.

| Element | Time | Grid movement |
|---|---|---|
| none | – | 0 px |

- The grid's top edge appears at 462 px at first paint (about 1.4 s) and stays there until 9 s. No layout shifts were recorded.
- The photo arrives later, at about 2.2 s (53 kB, served by Vercel at 1200 px wide). It fills the 270 px box that was already reserved, so nothing below it moves.
- LCP is the photo, at 2.4 s in the trace and 2.1 s in Lighthouse. **`size_grid_shift_px_max: 0` passes.**

**Real phone screenshot, after the photo swap:** [`screenshots/iphone-photo-size-tapped.jpg`](screenshots/iphone-photo-size-tapped.jpg) is a full-page iPhone screenshot of the live page with the product photo and EU 40.5 tapped. EU 40.5 is in stock, so the page shows "EU 40.5 · US M 7.5 / W 9" with no "few left" note. The 9 sold-out sizes are greyed out in place, the tech details are open, and the bar reads "Aggiungi al carrello · $140".

**Real phone screenshots, before the photo swap:** the live page was opened on an iPhone in Safari, with EU 45 tapped. EU 45 is in stock, so the page shows "EU 45 · US M 11 / W 12.5" with no "few left" note, and the bar reads "Aggiungi al carrello · $140".

| [`screenshots/iphone-size-tapped.png`](screenshots/iphone-size-tapped.png) | [`screenshots/iphone-size-tapped-details.png`](screenshots/iphone-size-tapped-details.png) |
|---|---|
| <img src="screenshots/iphone-size-tapped.png" alt="iPhone, top of the live page with EU 45 tapped" width="260"> | <img src="screenshots/iphone-size-tapped-details.png" alt="iPhone, live page scrolled down with EU 45 tapped and tech details open" width="260"> |
| Top of the page (before the photo swap): placeholder, name, price, size grid | Scrolled down: grid, tech details open, reviews |

**Emulated phone screenshot:** [`screenshots/phone-size-tapped.png`](screenshots/phone-size-tapped.png) shows the live page at 375 × 812 (3x, mobile, touch) with EU 42 tapped. EU 42 is a low-stock size, so the page shows "EU 42 · US M 8.5 / W 10" and "Ne restano poche", and the bar reads "Aggiungi al carrello · $140". The screenshot was taken in Chrome's phone emulation, not on a physical phone.

**Live page checks:** all 26 size buttons render in `display_order`, at least 44 px each. The 9 sold-out sizes are greyed out and disabled in their spot. The grid's top edge sits at 462 px, and there is no horizontal scroll.

## Speed budget

[`speed-budget.json`](speed-budget.json) holds exactly the three keys required by the Web Platform Slow 4G Mobile Check Profile:

| Key | Value | Measured | Result |
|---|---|---|---|
| `performance_score_min` | 90 | 99, 99, 99 on the live page with the photo | pass |
| `size_grid_shift_px_max` | 0 | 0 px | pass |
| `size_button_min_px` | 44 | 44 px (smallest button, sold-out included) | pass |

The page renders all five watched elements: `size-grid` (1), `size-button` (17), `size-button-sold-out` (9), `main-photo` (1) and `price` (1).

## Automatic speed check

[`.github/workflows/speed-budget.yml`](.github/workflows/speed-budget.yml) runs on every successful Vercel production deploy of `main`. Vercel reports each deploy to GitHub as a commit status named "Vercel", and the workflow starts from that status. You can also start it by hand from the Actions tab.

[`scripts/check-speed-budget.mjs`](scripts/check-speed-budget.mjs) does the checking:

1. Waits until the live page serves the commit that was just deployed. The page names its commit in a `deploy-commit` meta tag.
2. Runs mobile Lighthouse 3 times with the profile's settings (Slow 4G, 4x CPU, 375 × 812 at 3x) and takes the median score.
3. Loads the page again on Slow 4G with a 4x CPU slowdown. It follows the size grid's top edge from first paint to fully loaded, measures every size button, and confirms all five watched elements are on the page.
4. Compares the results with [`speed-budget.json`](speed-budget.json). It also fails if the file has a missing or extra key.

If any budget isn't met, the workflow fails and GitHub marks the commit with a red cross. The Lighthouse reports are kept as a workflow artifact, and the results table appears in the run summary.

## Trace findings

Each row is one run of [`TRACE_PROMPT.md`](TRACE_PROMPT.md) on Slow 4G, with a 375 × 812 viewport at 3x, mobile and touch on, 4x CPU slowdown, and a cold load.

| Run | Page | Main photo | Elements that move the grid | Grid movement | Grid top | CLS | LCP element | LCP (trace) |
|---|---|---|---|---|---|---|---|---|
| 1 | local production build | grey placeholder | none | **0 px** | 462 px from first paint (~1.3 s) to 8 s | 0.00 | "43" text in the placeholder | 1.5 s |
| 2 | live Vercel page | real product photo (53 kB) | none | **0 px** | 462 px from first paint (~1.4 s) to 9 s | 0.00 | `main-photo` image | 2.4 s |

**What changed between the runs:** the real photo is heavier and arrives later (about 2.2 s), so LCP moves from 1.5 s to 2.4 s. It also becomes the photo, as the profile expects. The grid still doesn't move, because the photo fills a box whose 270 px were reserved before it loaded. `size_grid_shift_px_max: 0` passes in both runs.

### Run 1 in detail (grey placeholder)

These were measured on 1 December 2026 on the production build (`next build` + `next start`), served locally. The trace used Chrome DevTools at a 375 × 812 viewport, 3x pixel density, mobile and touch on, Slow 4G, 4x CPU slowdown, and a cold load with the cache cleared.

**Elements that move the size grid**

| Element | Time | Grid movement |
|---|---|---|
| none | – | 0 px |

- **Total grid movement: 0 px.** The grid's top edge appears at 462 px at first paint (about 1.3 s) and stays there until 8 s, well past full load (about 2.0 s). No layout shifts were recorded, and CLS is 0.00.
- **`main-photo` and `price`** appear in the same frame as the grid (about 1.3 s), so neither can push it down later. The font (Geist, via `next/font`) is ready at 0.58 s, before first paint.
- **LCP: 1.5 s.** The LCP element is the large "43" inside the grey placeholder, not `main-photo`, because Chrome doesn't count gradient backgrounds as content. With a real photo this should change.
- **`size_grid_shift_px_max: 0` passes.**

**Lighthouse 12.8.2** used the profile's exact settings: mobile, `simulate`, 150 ms RTT, 1638.4 Kbps, 4x CPU, 375 × 812 at 3x. It ran 3 times before the price min-height change:

| Run | Score | FCP | LCP | TBT | CLS |
|---|---|---|---|---|---|
| 1 | 99 | 0.8 s | 2.2 s | 10 ms | 0 |
| 2 | 99 | 0.8 s | 2.2 s | 10 ms | 0 |
| 3 | 99 | 0.8 s | 2.2 s | 10 ms | 0 |

The profile measures the score on the live Vercel page. These runs were made locally, so the live score may differ slightly.

## What holds the space in place

- **Photo: fixed height.** The `main-photo` box has `h-[270px]` at full width (`app/components/Hero.tsx`). The photo uses `next/image` with `fill`, so it takes the box's size instead of its own. The box's space is held before the image arrives, and the late photo can't push the grid down. The launch pill is absolutely positioned on top.
- **Price: fixed minimum height.** The `price` line has `min-h-7`, which is 28 px or one `text-lg` line (`app/page.tsx`). Its space is held even if the text or font arrives late. The text is also in the first HTML (the page is prerendered from the JSON at build time), and the font is self-hosted and preloaded with a size-matched fallback.
- **Size grid: fixed cells.** Every size, sold-out included, keeps a 44 × 44 cell in a 7-column grid, so stock changes never move the other buttons.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start   # production build
```
