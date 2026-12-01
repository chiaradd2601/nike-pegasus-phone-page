# Shoe page build prompt

Build a phone-first Next.js page (App Router, Tailwind CSS) for the Nike Pegasus 43 using `data/pegasus-43.json`. Show name, colorway and $140 price once at the top, under a 375×270 grey placeholder for the main photo. Below, a grid of all 26 size buttons, 44×44 px, 7 per row, in `display_order`, labelled with the EU size. Sold-out sizes (`stock_status: "sold_out"`) stay in their spot, greyed out and not selectable, so the grid never shifts. Show the US size and a "few left" note for `low_stock` when a size is picked. Then tech copy and reviews. Must fit 375 px wide with no horizontal scroll.

When you're done, hand back the GitHub repository link, a short list of the files you created or changed, and one line confirming that, at 375 px wide, all 26 size buttons show at 44×44 with the 4 sold-out sizes greyed out in their spot.
