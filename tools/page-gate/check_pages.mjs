#!/usr/bin/env node
// Fast desktop + mobile page gate for DeliveryGuide.
// Usage:
//   node check_pages.mjs /path/to/DeliveryGuide
//   node check_pages.mjs https://aispanda.github.io/B2B-Commerce/DeliveryGuide/
// Requires playwright-core (installed in this tools folder) and Chrome at /Applications/Google Chrome.app.
import { chromium } from "playwright";
import { createServer } from "node:http";
import { readFile, stat, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const target = process.argv[2] || process.cwd();
const CHROME = process.env.CHROME_BIN || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const MIME = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8", ".md": "text/markdown; charset=utf-8", ".txt": "text/plain; charset=utf-8", ".csv": "text/csv; charset=utf-8", ".png": "image/png", ".svg": "image/svg+xml" };

async function startServer(root) {
  const abs = path.resolve(root);
  const server = createServer(async (req, res) => {
    try {
      let rel = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
      if (rel === "/favicon.ico") { res.writeHead(204); res.end(); return; }
      if (rel.endsWith("/")) rel += "index.html";
      const file = path.resolve(abs, "." + rel);
      if (!file.startsWith(abs)) { res.writeHead(403); res.end("forbidden"); return; }
      const s = await stat(file);
      if (!s.isFile()) { res.writeHead(404); res.end("not found"); return; }
      const data = await readFile(file);
      res.writeHead(200, { "content-type": MIME[path.extname(file).toLowerCase()] || "application/octet-stream" });
      res.end(data);
    } catch { res.writeHead(404); res.end("not found"); }
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const port = server.address().port;
  return { url: `http://127.0.0.1:${port}/`, close: () => new Promise((r) => server.close(r)) };
}

const ROUTES = [
  { name: "overview", hash: "#/overview" },
  { name: "stages", hash: "#/stages" },
  { name: "screens", hash: "#/screens" },
  { name: "screen-states", hash: "#/screen-states" },
  { name: "components", hash: "#/components" },
  { name: "data-points", hash: "#/data-points" },
  { name: "stage-detail", hash: "#/stages/STG-CART" },
  { name: "screen-detail", hash: "#/screens/SCR-015" },
  { name: "journeys", hash: "#/journeys" },
  { name: "journey-detail", hash: "#/journeys/JRN-01" },
  { name: "persona-detail", hash: "#/personas/PER-BUYER" },
  { name: "kpis", hash: "#/kpis" },
  { name: "kpi-detail", hash: "#/kpis/KPI-001" },
  { name: "stories", hash: "#/stories" },
  { name: "stories-filter", hash: "#/stories?stage=STG-CART&persona=PER-BUYER" },
  { name: "story-detail", hash: "#/stories/US-010" },
  { name: "coverage", hash: "#/coverage" },
  { name: "sources", hash: "#/sources" }
];

const VIEWPORTS = [
  { name: "desktop", viewport: { width: 1440, height: 900 }, isMobile: false, hasTouch: false, deviceScaleFactor: 1 },
  { name: "mobile", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }
];

async function checkRoute(page, base, route, viewport, expected) {
  const issues = [];
  const logs = [];
  const onConsole = (msg) => {
    const where = (msg.location() && msg.location().url) || "";
    if (where.endsWith("/favicon.ico")) return;
    if (msg.type() === "error") logs.push("console error: " + msg.text());
    else if (msg.type() === "warning" && msg.text().includes("missing ui key")) logs.push("missing ui key warning: " + msg.text());
  };
  const onError = (err) => logs.push("page error: " + err.message);
  page.on("console", onConsole);
  page.on("pageerror", onError);
  try {
    await page.goto(base + route.hash, { waitUntil: "domcontentloaded", timeout: 20000 });
    await page.waitForSelector("#view h1, #view h2", { timeout: 5000 });
    await page.waitForTimeout(120);
    const info = await page.evaluate(() => {
      const de = document.documentElement, vw = window.innerWidth;
      const isScrollable = (el) => el.closest(".table-wrap, .tabs, .stage-path");
      const offenders = [...document.querySelectorAll("#view *")].filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && !isScrollable(el) && (r.right > vw + 1 || r.left < -1);
      }).slice(0, 4).map((el) => el.tagName + "." + (typeof el.className === "string" ? el.className.split(" ")[0] : ""));
      const txt = (document.getElementById("view")?.innerText || "").toLowerCase();
      const q = (s) => document.querySelectorAll(s).length;
      const vis = (s) => [...document.querySelectorAll(s)].filter((e) => e.getClientRects().length > 0).length;
      return {
        title: document.title, h1: document.querySelector("#view h1, #view h2")?.textContent || "",
        sw: de.scrollWidth, vw, offenders, missingUi: txt.includes("missing ui key"),
        stats: q(".stat"), stageCards: q(".stage-card"), journeyCards: q(".journey-card"), journeySteps: q(".jstep"),
        storyCards: q(".story-card"), visibleStoryCards: vis(".story-card"), acCards: q(".ac-card"), traceCards: q(".trace-card"),
        capCards: q(".capability-card"), tableWraps: q(".table-wrap"), rows: q("tbody tr"), menuGroups: q(".menu-group"), kpiCards: q(".kpi-card"), demoScenarios: q(".journey-demo"),
        tableOverflows: [...document.querySelectorAll("#view .table-wrap")].filter((el) => el.scrollWidth > el.clientWidth + 1).map((el) => ({
          first: (el.querySelector("th")?.textContent || "").trim(), sw: el.scrollWidth, cw: el.clientWidth
        })),
        activeNavVisible: (() => {
          const tabs = document.querySelector(".tabs"); const active = tabs?.querySelector('a[aria-current="page"]');
          if (!tabs || !active) return true;
          const tr = tabs.getBoundingClientRect(), ar = active.getBoundingClientRect();
          return ar.left >= tr.left - 1 && ar.right <= tr.right + 1;
        })(),
        storyCount: (document.getElementById("storyCount")?.textContent || "").trim(),
        stagePath: q(".stage-path-item"), legend: q(".legend .badge"),
        screenTreeItems: q(".component-tree-item"), screenTables: q(".detail-section .table-wrap"),
        screenListLinks: q("#view a[href^='#/screens/']"), gapBanners: q(".gap-banner"),
        screenBackHref: document.querySelector("a.back-link")?.getAttribute("href") || ""
      };
    });
    const fail = (msg) => issues.push(msg);
    if (info.sw > info.vw + 1) fail(`page overflow ${info.sw} > ${info.vw}`);
    if (info.offenders.length) fail("overflow elements: " + info.offenders.join(", "));
    if (viewport.name === "mobile" && info.tableOverflows.length) fail("table horizontal overflow: " + info.tableOverflows.map((t) => `${t.first || "table"} ${t.sw}>${t.cw}`).join(", "));
    if (viewport.name === "mobile" && !info.activeNavVisible) fail("active nav tab not visible in tabs strip");
    if (info.missingUi) fail("missing ui key rendered");
    if (!info.title || !info.h1) fail("missing title or heading");
    switch (route.name) {
      case "overview":
        if (info.stats !== expected.keyStats) fail(`stats ${info.stats} != ${expected.keyStats}`);
        if (info.journeyCards !== expected.journeys) fail(`journey cards ${info.journeyCards} != ${expected.journeys}`);
        if (info.stagePath !== expected.stages) fail(`stage path ${info.stagePath} != ${expected.stages}`);
        if (info.storyCards !== 0) fail(`overview story cards ${info.storyCards} != 0`);
        break;
      case "stages":
        if (info.stageCards !== expected.stages) fail(`stage cards ${info.stageCards} != ${expected.stages}`);
        break;
      case "screens":
        if (info.rows !== expected.screens) fail(`screen list rows ${info.rows} != ${expected.screens}`);
        if (info.screenListLinks !== expected.screens) fail(`screen list links ${info.screenListLinks} != ${expected.screens}`);
        break;
      case "screen-states":
        if (info.rows !== expected.screenStates) fail(`screen-state rows ${info.rows} != ${expected.screenStates}`);
        if (info.tableWraps !== 1) fail(`screen-state tables ${info.tableWraps} != 1`);
        if (info.h1 !== "Screen states") fail(`screen-state heading '${info.h1}'`);
        break;
      case "components":
        if (info.rows !== expected.components) fail(`component rows ${info.rows} != ${expected.components}`);
        if (info.tableWraps !== 1) fail(`component tables ${info.tableWraps} != 1`);
        if (info.h1 !== "Components") fail(`component heading '${info.h1}'`);
        break;
      case "data-points":
        if (info.rows !== expected.dataPoints) fail(`data-point rows ${info.rows} != ${expected.dataPoints}`);
        if (info.tableWraps !== 1) fail(`data-point tables ${info.tableWraps} != 1`);
        if (info.h1 !== "Data points") fail(`data-point heading '${info.h1}'`);
        break;
      case "stage-detail":
        if (info.capCards < 1) fail("no capability cards");
        if (info.tableWraps < 2) fail(`table wraps ${info.tableWraps} < 2`);
        if (info.storyCards < 1) fail("no stage story cards");
        break;
      case "screen-detail":
        if (info.h1 !== "Product Detail Page (PDP)") fail(`screen detail heading '${info.h1}'`);
        if (info.screenTreeItems < 1) fail("component tree missing");
        if (info.screenTables !== 2) fail(`screen tables ${info.screenTables} != 2`);
        if (info.rows !== expected.screen015Rows) fail(`screen rows ${info.rows} != ${expected.screen015Rows}`);
        if (!info.screenBackHref.startsWith("#/stages/STG-CATALOG")) fail(`screen back link '${info.screenBackHref}'`);
        break;
      case "journeys":
        if (info.journeyCards !== expected.journeys) fail(`journey cards ${info.journeyCards} != ${expected.journeys}`);
        break;
      case "journey-detail":
        if (info.journeySteps !== expected.jrn01Steps) fail(`JRN-01 steps ${info.journeySteps} != ${expected.jrn01Steps}`);
        if (info.demoScenarios !== 1) fail(`JRN-01 demo scenarios ${info.demoScenarios} != 1`);
        break;
      case "persona-detail":
        if (info.h1 !== "Buyer") fail(`persona detail heading '${info.h1}' != Buyer`);
        break;
      case "kpis":
        if (info.kpiCards !== expected.kpis) fail(`KPI cards ${info.kpiCards} != ${expected.kpis}`);
        break;
      case "kpi-detail":
        if (info.traceCards !== 1) fail(`KPI detail trace cards ${info.traceCards} != 1`);
        if (!info.h1.includes("Repeat order speed")) fail(`KPI detail heading '${info.h1}'`);
        break;
      case "stories":
        if (info.storyCards !== expected.stories) fail(`story cards ${info.storyCards} != ${expected.stories}`);
        if (!info.storyCount.includes(`${expected.stories} of ${expected.stories}`)) fail(`story count '${info.storyCount}'`);
        if (info.legend < 1) fail("no badge legend");
        break;
      case "stories-filter":
        if (info.storyCards !== expected.stories) fail(`story cards ${info.storyCards} != ${expected.stories}`);
        if (info.visibleStoryCards !== expected.cartBuyerStories) fail(`filtered visible ${info.visibleStoryCards} != ${expected.cartBuyerStories}`);
        if (!info.storyCount.includes(`${expected.cartBuyerStories} of ${expected.stories}`)) fail(`story count '${info.storyCount}'`);
        break;
      case "story-detail":
        if (info.acCards !== expected.story010Acs) fail(`AC cards ${info.acCards} != ${expected.story010Acs}`);
        if (info.traceCards !== 1) fail(`trace cards ${info.traceCards} != 1`);
        break;
      case "coverage":
        if (info.rows !== expected.coverageRows) fail(`coverage rows ${info.rows} != ${expected.coverageRows}`);
        if (info.tableWraps !== 1) fail(`table wraps ${info.tableWraps} != 1`);
        break;
      case "sources":
        if (info.rows !== expected.sourceRows) fail(`sources rows ${info.rows} != ${expected.sourceRows}`);
        if (info.tableWraps !== 2) fail(`table wraps ${info.tableWraps} != 2`);
        break;
    }
    return { issues: issues.concat(logs), info };
  } catch (err) {
    return { issues: ["navigation: " + err.message].concat(logs), info: null };
  } finally {
    page.off("console", onConsole);
    page.off("pageerror", onError);
  }
}

async function checkDesktopInteractions(browser, base, expected) {
  const issues = [];
  const context = await browser.newContext(VIEWPORTS[0]);
  const page = await context.newPage();
  try {
    // Filters + URL state
    await page.goto(base + "#/stories?stage=STG-CART", { waitUntil: "domcontentloaded" });
    await page.waitForSelector("#storyCards .story-card", { timeout: 5000 });
    const before = await page.evaluate(() => ({ count: document.getElementById("storyCount").textContent.trim(), visible: [...document.querySelectorAll("#storyCards .story-card")].filter((c) => c.style.display !== "none").length }));
    if (before.visible !== expected.cartStories) issues.push(`filter initial visible ${before.visible} != ${expected.cartStories}`);
    await page.selectOption("#filterJourney", "JRN-08");
    await page.waitForTimeout(150);
    const after = await page.evaluate(() => ({ hash: location.hash, count: document.getElementById("storyCount").textContent.trim(), visible: [...document.querySelectorAll("#storyCards .story-card")].filter((c) => c.style.display !== "none").length, emptyHidden: document.getElementById("storyEmpty").hidden }));
    if (after.visible !== 0) issues.push(`filter empty state visible ${after.visible} != 0`);
    if (after.emptyHidden) issues.push("empty state did not show");
    if (!after.hash.includes("stage=STG-CART") || !after.hash.includes("journey=JRN-08")) issues.push("filter hash not updated: " + after.hash);
    await page.click("[data-clear-filters]");
    await page.waitForTimeout(150);
    const cleared = await page.evaluate(() => ({ hash: location.hash, count: document.getElementById("storyCount").textContent.trim() }));
    if (cleared.hash !== "#/stories" || !cleared.count.startsWith(`${expected.stories} of ${expected.stories}`)) issues.push(`clear filters failed: ${cleared.hash} ${cleared.count}`);

    // Use with AI menu
    await page.goto(base + "#/overview", { waitUntil: "domcontentloaded" });
    await page.waitForSelector("#exportBtn", { timeout: 5000 });
    await page.click("#exportBtn");
    const menu = await page.evaluate(() => ({
      label: document.getElementById("exportBtn").textContent.trim(),
      hidden: document.getElementById("exportMenu").hidden,
      groups: [...document.querySelectorAll("#exportMenu .menu-group-title")].map((x) => x.textContent),
      copyLinks: document.querySelectorAll("#exportMenu [data-copy-link]").length,
      links: [...document.querySelectorAll("#exportMenu a.menu-link")].map((a) => ({ text: a.textContent, href: a.getAttribute("href"), download: a.hasAttribute("download") }))
    }));
    if (menu.hidden) issues.push("menu did not open");
    if (!menu.label.includes("Use with AI")) issues.push("menu label: " + menu.label);
    for (const g of ["JSON", "Markdown", "llms.txt", "Build specs", "E2E scripts", "Source CSVs"]) if (!menu.groups.includes(g)) issues.push("menu missing group " + g);
    if (menu.copyLinks !== 6) issues.push(`copy link buttons ${menu.copyLinks} != 6`);
    if (!menu.links.some((l) => /delivery-guide-data\.json$/.test(l.href) && l.download)) issues.push("missing JSON download link");
    await page.keyboard.press("Escape");

    // Story detail actions and build spec fetch
    await page.goto(base + "#/stories/US-010", { waitUntil: "domcontentloaded" });
    await page.waitForSelector(".story-actions", { timeout: 5000 });
    const actions = await page.evaluate(() => [...document.querySelectorAll(".story-actions .btn")].map((b) => ({ text: b.textContent, href: b.getAttribute("href") })));
    for (const label of ["Copy Gherkin", "Copy Markdown", "Copy story link", "Open build spec", "Copy build spec YAML"]) if (!actions.some((a) => a.text === label)) issues.push("missing story action " + label);
    const specLink = actions.find((a) => a.text === "Open build spec");
    if (!specLink || !/build-spec\/build-specs\/US-010\.yaml$/.test(specLink.href || "")) issues.push("bad build spec link");

    // Journey actions
    await page.goto(base + "#/journeys/JRN-01", { waitUntil: "domcontentloaded" });
    await page.waitForSelector(".journey-actions", { timeout: 5000 });
    const journey = await page.evaluate(() => ({
      buttons: [...document.querySelectorAll(".journey-actions .btn")].map((b) => b.textContent),
      link: [...document.querySelectorAll(".journey-actions a")].map((a) => ({ text: a.textContent, href: a.getAttribute("href") }))
    }));
    if (!journey.buttons.includes("Copy journey Markdown")) issues.push("missing Copy journey Markdown");
    if (!journey.link.some((l) => /build-spec\/e2e\/JRN-01\.yaml$/.test(l.href))) issues.push("missing e2e script link");

    // Screen detail page back link and required sections
    await page.goto(base + "#/screens/SCR-015", { waitUntil: "domcontentloaded" });
    await page.waitForSelector(".component-tree-item", { timeout: 5000 });
    const screenPage = await page.evaluate(() => ({
      tables: document.querySelectorAll(".detail-section .table-wrap").length,
      rows: document.querySelectorAll(".detail-section .table-wrap tbody tr").length,
      back: document.querySelector("a.back-link")?.getAttribute("href") || "",
      treeItems: document.querySelectorAll(".component-tree-item").length
    }));
    if (screenPage.treeItems < 1) issues.push("screen detail missing component tree");
    if (screenPage.tables !== 2) issues.push(`screen detail tables ${screenPage.tables} != 2`);
    if (screenPage.rows !== expected.screen015Rows) issues.push(`screen detail rows ${screenPage.rows} != ${expected.screen015Rows}`);
    if (screenPage.back !== "#/stages/STG-CATALOG") issues.push(`screen detail back link '${screenPage.back}'`);
    await page.click("a.back-link");
    await page.waitForTimeout(150);
    const backHash = await page.evaluate(() => location.hash);
    if (!backHash.startsWith("#/stages/STG-CATALOG")) issues.push(`screen detail back link went to '${backHash}'`);

    // Screens list: every external screen links, spec opens detail, no-spec shows gap
    await page.goto(base + "#/screens", { waitUntil: "domcontentloaded" });
    await page.waitForSelector("#view .table-wrap tbody tr", { timeout: 5000 });
    const screenList = await page.evaluate(() => ({
      rows: document.querySelectorAll("#view .table-wrap tbody tr").length,
      links: [...document.querySelectorAll("#view a[href^='#/screens/']")].map((a) => a.getAttribute("href"))
    }));
    if (screenList.rows !== expected.screens) issues.push(`screens list rows ${screenList.rows} != ${expected.screens}`);
    if (screenList.links.length !== expected.screens) issues.push(`screens list links ${screenList.links.length} != ${expected.screens}`);
    for (const href of ["#/screens/SCR-015", "#/screens/SCR-001"]) {
      if (!screenList.links.includes(href)) issues.push(`screens list missing link ${href}`);
    }
    await page.goto(base + "#/screens/SCR-015", { waitUntil: "domcontentloaded" });
    await page.waitForSelector(".component-tree-item", { timeout: 5000 });
    const listDetail = await page.evaluate(() => ({ h1: document.querySelector("#view h1, #view h2")?.textContent || "", tree: document.querySelectorAll(".component-tree-item").length }));
    if (listDetail.h1 !== "Product Detail Page (PDP)" || listDetail.tree < 1) issues.push("screens list SCR-015 link did not open its detail page");
    await page.goto(base + "#/screens/SCR-001", { waitUntil: "domcontentloaded" });
    await page.waitForSelector(".gap-banner", { timeout: 5000 });
    const gap = await page.evaluate(() => ({ text: document.querySelector(".gap-banner")?.textContent || "", back: document.querySelector("a.back-link")?.getAttribute("href") || "" }));
    if (!gap.text.includes("SCR-001") || !gap.text.includes("No screen specification")) issues.push("screens list no-spec link did not show the gap banner");
    if (gap.back !== "#/screens") issues.push(`screen gap back link '${gap.back}' != #/screens`);

    // Generated machine readable files
    for (const p of ["data/delivery-guide-data.json", "delivery-guide.md", "llms.txt", "data/SCHEMA.md", "build-spec/build-specs/US-010.yaml"]) {
      const res = await context.request.get(base + p);
      if (res.status() !== 200) issues.push(`${p} status ${res.status()}`);
    }
    // Every llms.txt URL on the served site must return 200 (GitHub links skipped)
    const llmsRes = await context.request.get(base + "llms.txt");
    if (llmsRes.status() !== 200) issues.push(`llms.txt status ${llmsRes.status()}`);
    else {
      const llms = await llmsRes.text();
      const publicBase = expected.publicBase || "";
      for (const m of llms.matchAll(/\]\((https?:\/\/[^)]+)\)/g)) {
        const u = m[1];
        if (/^https?:\/\/(www\.)?github\.com\//.test(u)) continue;
        let targetUrl = null;
        if (publicBase && u.startsWith(publicBase)) targetUrl = base + u.slice(publicBase.length);
        else if (u.startsWith(base)) targetUrl = u;
        if (!targetUrl) continue;
        const res = await context.request.get(targetUrl);
        if (res.status() !== 200) issues.push(`llms link ${u} status ${res.status()}`);
      }
    }
  } catch (err) {
    issues.push("interaction error: " + err.message);
  } finally {
    await context.close();
  }
  return issues;
}

async function checkMobileMenu(browser, base) {
  const issues = [];
  const context = await browser.newContext(VIEWPORTS[1]);
  const page = await context.newPage();
  try {
    await page.goto(base + "#/overview", { waitUntil: "domcontentloaded" });
    await page.waitForSelector("#exportBtn", { timeout: 5000 });
    await page.click("#exportBtn");
    await page.waitForTimeout(150);
    const box = await page.evaluate(() => {
      const menu = document.getElementById("exportMenu");
      const r = menu.getBoundingClientRect();
      return { hidden: menu.hidden, left: r.left, right: r.right, top: r.top, bottom: r.bottom, vw: window.innerWidth, vh: window.innerHeight, sw: document.documentElement.scrollWidth };
    });
    if (box.hidden) issues.push("mobile menu did not open");
    if (box.sw > box.vw + 1) issues.push(`mobile menu caused page width ${box.sw} > ${box.vw}`);
    if (box.left < -1 || box.right > box.vw + 1) issues.push(`mobile menu overflows horizontally left=${Math.round(box.left)} right=${Math.round(box.right)} vw=${box.vw}`);
    if (box.top < -1 || box.bottom > box.vh + 1) issues.push(`mobile menu overflows vertically top=${Math.round(box.top)} bottom=${Math.round(box.bottom)} vh=${box.vh}`);
  } catch (err) {
    issues.push("mobile menu error: " + err.message);
  } finally {
    await context.close();
  }
  return issues;
}

async function main() {
  let srv = null;
  let base;
  if (target.startsWith("http://") || target.startsWith("https://")) base = target.replace(/\/?$/, "/");
  else {
    if (!existsSync(path.join(path.resolve(target), "index.html"))) {
      console.error("Target folder has no index.html:", path.resolve(target));
      process.exit(2);
    }
    srv = await startServer(target);
    base = srv.url;
  }
  const apiRes = await fetch(base + "data/delivery-guide-data.json", { cache: "no-store" });
  if (!apiRes.ok) throw new Error("data JSON status " + apiRes.status);
  const api = await apiRes.json();
  const expected = {
    keyStats: 4,
    stages: api.meta.counts.stages,
    screens: api.screens.length,
    screenStates: (api.screenStates || []).length,
    components: (api.components || []).length,
    dataPoints: (api.dataPoints || []).length,
    journeys: api.meta.counts.journeys,
    stories: api.meta.counts.stories,
    coverageRows: api.coverage.length,
    sourceRows: api.sources.length + api.decisions.length,
    jrn01Steps: api.journeySteps.filter((s) => s.journeyId === "JRN-01").length,
    cartStories: api.stories.filter((s) => s.stageId === "STG-CART").length,
    cartBuyerStories: api.stories.filter((s) => s.stageId === "STG-CART" && s.personaId === "PER-BUYER").length,
    story010Acs: api.acceptanceCriteria.filter((a) => a.storyId === "US-010").length,
    screen015Rows: (() => {
      const scr = api.screens.find((s) => s.id === "SCR-015") || {};
      return (scr.dataPoints || []).length + (scr.states || []).length;
    })(),
    kpis: api.kpis ? api.kpis.length : 0,
    publicBase: (api.ui && api.ui["site.baseUrl"]) || ""
  };
  const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN || (existsSync(CHROME) ? CHROME : undefined), headless: true });
  const started = Date.now();
  const failures = [];
  let checks = 0;
  const failDir = path.join(here, "failures");
  try {
    for (const viewport of VIEWPORTS) {
      const context = await browser.newContext(viewport);
      for (const route of ROUTES) {
        const page = await context.newPage();
        const { issues } = await checkRoute(page, base, route, viewport, expected);
        checks++;
        if (issues.length) {
          failures.push({ viewport: viewport.name, route: route.name, issues });
          await mkdir(failDir, { recursive: true });
          await page.screenshot({ path: path.join(failDir, `${viewport.name}-${route.name}.png`), fullPage: true }).catch(() => {});
        }
        await page.close();
      }
      await context.close();
    }
    const actionIssues = await checkDesktopInteractions(browser, base, expected);
    checks++;
    if (actionIssues.length) failures.push({ viewport: "desktop", route: "interactions", issues: actionIssues });
    const mobileMenuIssues = await checkMobileMenu(browser, base);
    checks++;
    if (mobileMenuIssues.length) failures.push({ viewport: "mobile", route: "menu", issues: mobileMenuIssues });
  } finally {
    await browser.close();
    if (srv) await srv.close();
  }
  const secs = ((Date.now() - started) / 1000).toFixed(1);
  if (failures.length) {
    console.log(`FAIL ${failures.length} of ${checks} checks in ${secs}s`);
    for (const f of failures) console.log(`- [${f.viewport}] ${f.route}: ${f.issues.join("; ")}`);
    console.log(`Screenshots: ${failDir}`);
    process.exit(1);
  }
  console.log(`PASS ${checks} checks (${ROUTES.length} views x ${VIEWPORTS.length} viewports + interactions + mobile menu) in ${secs}s`);
}

main().catch((err) => { console.error("FATAL", err.message); process.exit(1); });
