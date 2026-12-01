# Phone trace prompt

Using the Chrome DevTools MCP, record a performance trace of the Pegasus 43 page (production build at http://localhost:3044) with the same settings as the Web Platform Slow 4G Mobile Check Profile:

- Phone screen: 375 × 812 CSS px viewport, 3x device pixel ratio, mobile and touch on.
- Network: Slow 4G (150 ms round trip, 1638.4 Kbps).
- CPU: 4x slowdown.
- Cold load: reload with the cache cleared.

Track the top edge of `[data-testid="size-grid"]` from first paint to fully loaded. List every element that moves the size grid. For each one, give its `data-testid` (or tag and class if it has none), the time in ms after navigation start, and how many CSS px the grid moved. Also check `main-photo` and `price`, since a late photo or late price text can push the grid down.

Hand back a short table (element, time, grid movement in px), the total grid movement, the LCP element and time, and one line saying whether `size_grid_shift_px_max: 0` passes.
