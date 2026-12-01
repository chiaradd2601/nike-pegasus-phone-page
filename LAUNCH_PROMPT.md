# Vercel launch and Lighthouse prompt

Put the Pegasus 43 phone page live on Vercel and check it as a phone.

1. **Go live:** the repo `chiaradd2601/nike-pegasus-phone-page` is connected to Vercel (team chiadd, Hobby), and every push to `main` deploys to production. Push the current `main`, wait until the production deployment is Ready, and confirm it serves the latest commit at https://nike-pegasus-phone-page-eight.vercel.app.
2. **Check the stock:** on the live page, confirm all 26 size buttons render in `display_order`, with the 9 sold-out sizes from the 8 December 2026 snapshot (EU 36.5, 38.5, 42.5, 44, 45.5, 48.5, 49.5, 50, 50.5) greyed out and disabled in their spot.
3. **Run mobile Lighthouse** on the vercel.app address, performance only, with the Web Platform Slow 4G Mobile Check Profile settings: `formFactor: mobile`, `throttlingMethod: simulate`, `rttMs: 150`, `throughputKbps: 1638.4`, `cpuSlowdownMultiplier: 4`, and a 375 × 812 screen at `deviceScaleFactor: 3` with mobile on. Run it 3 times and save the HTML and JSON reports in `lighthouse/`.
4. **Take a phone screenshot** of the live page at 375 × 812 (3x, mobile, touch) with a low-stock size tapped, so the US size and "Ne restano poche" show. Save it as `screenshots/phone-size-tapped.png`.
5. **Update the README:** put the live link at the very top, followed by the median Lighthouse score and the screenshot.

Hand back the live link, the three Lighthouse scores with FCP, LCP, TBT and CLS, a pass or fail for each key in `speed-budget.json` (`performance_score_min` ≥ 90, `size_grid_shift_px_max` = 0, `size_button_min_px` ≥ 44), and the path to the screenshot.
