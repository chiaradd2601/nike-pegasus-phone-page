// Checks a deployed page against speed-budget.json, using the settings of the
// Web Platform Slow 4G Mobile Check Profile.
//
//   PAGE_URL=https://… [EXPECTED_SHA=<commit>] [RUNS=3] node scripts/check-speed-budget.mjs
//
// Needs lighthouse (which brings chrome-launcher and puppeteer-core) and Chrome.
import fs from "node:fs";
import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";
import puppeteer from "puppeteer-core";

const PAGE_URL = process.env.PAGE_URL ?? "https://nike-pegasus-phone-page-eight.vercel.app";
const EXPECTED_SHA = process.env.EXPECTED_SHA ?? "";
const RUNS = Number(process.env.RUNS ?? 3);
const OUT_DIR = process.env.OUT_DIR ?? "speed-check";

// Same values as lighthouse_settings in the profile.
const SETTINGS = {
  formFactor: "mobile",
  throttlingMethod: "simulate",
  throttling: {
    rttMs: 150,
    throughputKbps: 1638.4,
    requestLatencyMs: 562.5,
    downloadThroughputKbps: 1474.56,
    uploadThroughputKbps: 675,
    cpuSlowdownMultiplier: 4,
  },
  screenEmulation: { mobile: true, width: 375, height: 812, deviceScaleFactor: 3, disabled: false },
};
const WATCHED = ["size-grid", "size-button", "size-button-sold-out", "main-photo", "price"];

const budget = JSON.parse(fs.readFileSync("speed-budget.json", "utf8"));
const KEYS = ["performance_score_min", "size_grid_shift_px_max", "size_button_min_px"];
const keys = Object.keys(budget).sort();
if (keys.join() !== [...KEYS].sort().join()) {
  fail(`speed-budget.json must have exactly these keys: ${KEYS.join(", ")}. Found: ${keys.join(", ")}`);
}

function fail(message) {
  console.error(`✗ ${message}`);
  process.exit(1);
}

// Waits until the live page serves the commit that was just deployed.
async function waitForCommit() {
  if (!EXPECTED_SHA) return;
  for (let i = 0; i < 60; i++) {
    const html = await fetch(`${PAGE_URL}?check=${Date.now()}`).then((r) => r.text()).catch(() => "");
    const served = html.match(/<meta name="deploy-commit" content="([^"]+)"/)?.[1];
    if (served === EXPECTED_SHA) return console.log(`Page serves commit ${served.slice(0, 7)}.`);
    await new Promise((r) => setTimeout(r, 5000));
  }
  fail(`After 5 minutes ${PAGE_URL} still doesn't serve commit ${EXPECTED_SHA.slice(0, 7)}.`);
}

async function runLighthouse(port, i) {
  const result = await lighthouse(
    PAGE_URL,
    { port, output: ["html", "json"], logLevel: "error", onlyCategories: ["performance"] },
    { extends: "lighthouse:default", settings: { ...SETTINGS, onlyCategories: ["performance"] } },
  );
  const [html, json] = result.report;
  fs.writeFileSync(`${OUT_DIR}/lighthouse-${i}.report.html`, html);
  fs.writeFileSync(`${OUT_DIR}/lighthouse-${i}.report.json`, json);
  const a = result.lhr.audits;
  return {
    score: Math.round(result.lhr.categories.performance.score * 100),
    lcp: a["largest-contentful-paint"].displayValue,
    cls: a["cumulative-layout-shift"].displayValue,
  };
}

// Follows the grid's top edge from first paint to fully loaded, on Slow 4G with a 4x slower CPU.
async function measureGrid(port) {
  const browser = await puppeteer.connect({ browserURL: `http://127.0.0.1:${port}` });
  const page = await browser.newPage();
  await page.emulate({
    viewport: { width: 375, height: 812, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
    userAgent: await browser.userAgent(),
  });
  const cdp = await page.createCDPSession();
  await cdp.send("Network.enable");
  await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
  await cdp.send("Network.emulateNetworkConditions", {
    offline: false,
    latency: SETTINGS.throttling.requestLatencyMs,
    downloadThroughput: (SETTINGS.throttling.downloadThroughputKbps * 1024) / 8,
    uploadThroughput: (SETTINGS.throttling.uploadThroughputKbps * 1024) / 8,
  });
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: SETTINGS.throttling.cpuSlowdownMultiplier });
  await page.evaluateOnNewDocument(() => {
    const tops = (window.__gridTops = []);
    const tick = () => {
      const grid = document.querySelector('[data-testid="size-grid"]');
      if (grid) tops.push(grid.getBoundingClientRect().top + window.scrollY);
      if (!window.__stopTracking) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  await page.goto(PAGE_URL, { waitUntil: "load", timeout: 120_000 });
  await new Promise((r) => setTimeout(r, 3000));
  const result = await page.evaluate((watched) => {
    window.__stopTracking = true;
    const tops = window.__gridTops;
    const sides = [...document.querySelectorAll('[data-testid="size-button"], [data-testid="size-button-sold-out"]')].map(
      (b) => {
        const r = b.getBoundingClientRect();
        return Math.min(r.width, r.height);
      },
    );
    return {
      found: Object.fromEntries(watched.map((id) => [id, document.querySelectorAll(`[data-testid="${id}"]`).length])),
      gridShift: tops.length ? Math.max(...tops) - Math.min(...tops) : null,
      gridTop: tops.length ? tops[0] : null,
      buttons: sides.length,
      smallestButton: sides.length ? Math.min(...sides) : null,
    };
  }, WATCHED);
  await page.close();
  await browser.disconnect();
  return result;
}

fs.mkdirSync(OUT_DIR, { recursive: true });
await waitForCommit();

const chrome = await chromeLauncher.launch({ chromeFlags: ["--headless=new", "--no-sandbox"] });
let runs, grid;
try {
  runs = [];
  for (let i = 1; i <= RUNS; i++) runs.push(await runLighthouse(chrome.port, i));
  grid = await measureGrid(chrome.port);
} finally {
  await chrome.kill();
}

const scores = runs.map((r) => r.score).sort((a, b) => a - b);
const median = scores[Math.floor(scores.length / 2)];
const missing = WATCHED.filter((id) => !grid.found[id]);
const checks = [
  ["performance_score_min", `median ${median} (${runs.map((r) => r.score).join(", ")})`, `≥ ${budget.performance_score_min}`, median >= budget.performance_score_min],
  ["size_grid_shift_px_max", `${grid.gridShift} px`, `≤ ${budget.size_grid_shift_px_max} px`, grid.gridShift !== null && grid.gridShift <= budget.size_grid_shift_px_max],
  ["size_button_min_px", `${grid.smallestButton} px (${grid.buttons} buttons)`, `≥ ${budget.size_button_min_px} px`, grid.smallestButton !== null && grid.smallestButton >= budget.size_button_min_px],
  ["watched elements", missing.length ? `missing: ${missing.join(", ")}` : "all 5 found", "all 5 found", missing.length === 0],
];

const summary = [
  `## Speed budget check`,
  ``,
  `Page: ${PAGE_URL}${EXPECTED_SHA ? ` (commit ${EXPECTED_SHA.slice(0, 7)})` : ""}`,
  ``,
  `| Check | Measured | Budget | Result |`,
  `|---|---|---|---|`,
  ...checks.map(([name, measured, limit, ok]) => `| \`${name}\` | ${measured} | ${limit} | ${ok ? "✅ pass" : "❌ fail"} |`),
  ``,
  `| Lighthouse run | Score | LCP | CLS |`,
  `|---|---|---|---|`,
  ...runs.map((r, i) => `| ${i + 1} | ${r.score} | ${r.lcp} | ${r.cls} |`),
].join("\n");

console.log(summary);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary + "\n");
fs.writeFileSync(`${OUT_DIR}/summary.md`, summary + "\n");

const failed = checks.filter((c) => !c[3]).map((c) => c[0]);
if (failed.length) fail(`Speed budget not met: ${failed.join(", ")}`);
console.log("✓ Speed budget met.");
