(function () {
  "use strict";

  const DATA = window.DELIVERY_GUIDE_DATA;
  const UIC = window.UIC;
  const UI = (DATA && DATA.ui) || {};
  const view = document.getElementById("view");
  const toast = document.getElementById("toast");
  const exportBtn = document.getElementById("exportBtn");
  const exportMenu = document.getElementById("exportMenu");
  const copyFallback = document.getElementById("copyFallback");
  const copyFallbackInput = document.getElementById("copyFallbackInput");
  const copyFallbackClose = document.getElementById("copyFallbackClose");
  let copyFallbackOpener = null;

  function t(key, vars) {
    const s = UI[key];
    if (s == null) {
      if (window.console) console.warn("missing ui key", key);
      return key;
    }
    return s.replace(/\{(\w+)\}/g, (m, k) => (vars && k in vars ? vars[k] : m));
  }

  if (!DATA || !UIC) {
    if (view) view.innerHTML = '<div class="gap-banner">' + (UIC ? UIC.esc(t("error.data")) : "DeliveryGuide data failed to load.") + "</div>";
    return;
  }

  document.querySelectorAll("[data-ui]").forEach((el) => {
    const key = el.getAttribute("data-ui");
    const attr = el.getAttribute("data-ui-attr");
    const value = t(key, { version: DATA.meta.version });
    if (attr) el.setAttribute(attr, value); else el.textContent = value;
  });
  document.title = t("site.title");

  const { esc, badge, routeBadge, statusLabel, statusBadge, chip, card, statTile, sectionHead, kv, acCard, journeyStep, emptyState, banner, button } = UIC;

  const STATUS_ORDER = ["DRAFT", "READY TO DESIGN", "READY TO BUILD", "BLOCKED", "BUILT", "TESTED"];

  const byId = (arr) => Object.fromEntries(arr.map((x) => [x.id, x]));
  const stages = byId(DATA.stages);
  const personas = byId(DATA.personas);
  const capabilities = byId(DATA.capabilities);
  const stories = byId(DATA.stories);
  const screens = byId(DATA.screens || []);
  const screenStates = DATA.screenStates || [];
  const components = DATA.components || [];
  const dataPoints = DATA.dataPoints || [];
  const dataEntities = byId(DATA.dataEntities || []);
  const sources = byId(DATA.sources);
  const decisions = byId(DATA.decisions);
  const kpis = DATA.kpis || [];
  const dashboards = DATA.dashboards || [];
  const kpisById = byId(kpis);
  const dashboardsById = byId(dashboards);
  const acs = DATA.acceptanceCriteria;
  const acMap = byId(acs);
  const journeys = DATA.journeys || [];
  const journeyById = byId(journeys);
  const journeySteps = DATA.journeySteps || [];
  const stepsByJourney = {};
  journeySteps.forEach((step) => {
    (stepsByJourney[step.journeyId] = stepsByJourney[step.journeyId] || []).push(step);
  });
  Object.values(stepsByJourney).forEach((list) => list.sort((a, b) => a.stepNo - b.stepNo));

  function journeysFor(field, value) {
    const found = {};
    journeySteps.forEach((step) => {
      if (step[field] !== value) return;
      if (!found[step.journeyId]) found[step.journeyId] = [];
      if (!found[step.journeyId].includes(step.stepNo)) found[step.journeyId].push(step.stepNo);
    });
    return Object.keys(found).sort().map((jid) => ({ journey: journeyById[jid], steps: found[jid] }));
  }

  function acsFor(storyId) {
    return acs.filter((a) => a.storyId === storyId);
  }

  function kpiChips(list) {
    if (!list.length) return '<span class="muted">' + esc(t("trace.dash")) + "</span>";
    return list.map((k) => chip(k.id + " — " + k.name, "#/kpis/" + encodeURIComponent(k.id), k.name)).join(" ");
  }

  function kpiSection(list) {
    if (!list.length) return '<p class="muted small">' + esc(t("kpis.none")) + "</p>";
    return '<div class="link-row">' + kpiChips(list) + "</div>";
  }

  function kpisForStageIds(stageIds) {
    return kpis.filter((k) => (k.stageIds || []).some((sid) => stageIds.includes(sid)));
  }

  function personaChip(pid) {
    const p = personas[pid];
    return '<a class="chip" href="#/personas/' + encodeURIComponent(pid) + '">' + esc(p ? p.name : pid) + "</a>";
  }

  function sourceLinks(sourceIds) {
    if (!sourceIds || !sourceIds.length) return '<span class="muted">' + esc(t("sources.unknown")) + "</span>";
    return sourceIds.map((id) => {
      const source = sources[id];
      if (!source) return '<span class="muted">' + esc(id) + "</span>";
      return '<a class="source-link" href="' + esc(source.url) + '" target="_blank" rel="noopener">' + esc(source.title) + "</a>";
    }).join("<br>");
  }

  function dataTable(headers, rows) {
    return '<div class="table-wrap"><table><thead><tr>' +
      headers.map((h) => "<th>" + esc(h) + "</th>").join("") +
      "</tr></thead><tbody>" +
      rows.map((cells) => "<tr>" + cells.map((cell, i) => '<td data-label="' + esc(headers[i]) + '"><div class="cell-val">' + cell + "</div></td>").join("") + "</tr>").join("") +
      "</tbody></table></div>";
  }

  function decisionLink(id) {
    if (!id) return '<span class="muted">' + esc(t("trace.dash")) + "</span>";
    const d = decisions[id];
    return d ? '<a href="#/sources">' + esc(id) + "</a> " + esc(t("trace.dash")) + " " + esc(d.statement) : esc(id);
  }

  function acActor(ac) {
    const p = personas[ac.personaId];
    return t("ac.asA", { persona: p ? p.name : (ac.personaId || "") });
  }

  function gherkinForAc(ac) {
    const tags = ["@" + ac.id].concat((ac.tags || []).filter((tag) => tag !== "@" + ac.id)).join(" ");
    const lines = [tags, acActor(ac), "Scenario: " + ac.scenario];
    ac.given.forEach((s, i) => lines.push((i === 0 ? "  Given " : "  And ") + s));
    ac.when.forEach((s, i) => lines.push((i === 0 ? "  When " : "  And ") + s));
    ac.then.forEach((s, i) => lines.push((i === 0 ? "  Then " : "  And ") + s));
    lines.push("  # " + t("ac.expectedResult") + " " + ac.expectedResult + "  " + t("ac.verification") + " " + ac.verificationStatus);
    return lines.join("\n");
  }

  function gherkinForStory(story) {
    const list = acsFor(story.id);
    return ["Feature: " + story.title, ""].concat(list.map(gherkinForAc)).join("\n\n");
  }

  function journeyMarkdown(journey) {
    const steps = stepsByJourney[journey.id] || [];
    const lines = ["# " + journey.id + " — " + journey.name, "", journey.narrative, "", "## Steps", ""];
    steps.forEach((step) => {
      const stage = stages[step.stageId];
      const persona = personas[step.personaId];
      const story = stories[step.storyId];
      const ac = acMap[step.acId];
      lines.push("### Step " + step.stepNo + " — " + (stage ? stage.name : step.stageId) + " · " + (persona ? persona.name : step.personaId));
      lines.push("");
      lines.push("- Story: " + step.storyId + " — " + (story ? story.title : step.storyId));
      lines.push("- Acceptance criterion: " + step.acId + (ac ? " — " + ac.scenario : ""));
      lines.push("- Handoff: " + step.handoff);
      lines.push("");
      if (ac) {
        lines.push("```gherkin");
        lines.push(gherkinForAc(ac));
        lines.push("```", "");
      }
    });
    return lines.join("\n");
  }

  function storyMarkdown(story) {
    const persona = personas[story.personaId];
    const caps = story.capabilityIds.map((id) => id + " — " + (capabilities[id] ? capabilities[id].name : "")).join("; ");
    const lines = [
      "# " + story.id + " — " + story.title,
      "",
      "- Stage: " + (stages[story.stageId] ? stages[story.stageId].name : story.stageId),
      "- Capabilities: " + caps,
      "- Screens: " + ((story.screenIds || []).join("; ") || "—"),
      "- Persona: " + (persona ? persona.name : story.personaId),
      "- Route: " + story.route,
      "- Requirement source: " + story.requirementSource,
      "- Applicability: " + story.applicability,
      "- Evidence status: " + story.evidenceStatus + " · Verification: " + story.verificationStatus,
      "- Status: " + story.status,
      "- Status reason: " + (story.statusReason || "—"),
      "",
      "## User story",
      story.userStory,
      "",
      "## Scope",
      story.scope,
      "",
      "## Out of scope",
      story.outOfScope,
      "",
      "## Acceptance criteria",
      ""
    ];
    acsFor(story.id).forEach((ac) => {
      lines.push("### " + ac.id + " — " + ac.type + " — " + ac.scenario);
      lines.push("```gherkin");
      lines.push(gherkinForAc(ac));
      lines.push("```", "");
    });
    return lines.join("\n");
  }

  function buildMarkdown() {
    const c = DATA.meta.counts;
    const lines = [
      "# " + DATA.meta.title,
      "",
      "- Version: " + DATA.meta.version + " · Snapshot: " + DATA.meta.snapshotDate,
      "- " + DATA.meta.company + " · Release: " + DATA.meta.release,
      "- Counts: " + c.stages + " stages, " + c.capabilities + " capabilities, " + c.stories + " stories, " + c.acceptanceCriteria + " acceptance criteria, " + c.sources + " sources, " + (c.kpis || 0) + " KPIs, " + (c.dashboards || 0) + " dashboards",
      "- Fictional illustrative example — synthetic data; not a real company, not approved requirements, not org-verified.",
      "",
      "## Stages",
      ""
    ];
    DATA.stages.forEach((stage) => {
      lines.push("### " + stage.id + " — " + stage.name);
      lines.push(stage.narrative, "");
    });
    lines.push("## Journeys", "");
    journeys.forEach((journey) => {
      lines.push("### " + journey.id + " — " + journey.name);
      lines.push(journey.narrative);
      if (journey.demoScenario) lines.push("- Demo scenario: " + journey.demoScenario);
      lines.push("");
      (stepsByJourney[journey.id] || []).forEach((step) => {
        const stage = stages[step.stageId];
        const story = stories[step.storyId];
        const persona = personas[step.personaId];
        lines.push("- Step " + step.stepNo + ": " + (stage ? stage.name : step.stageId) + " · " + (story ? story.title : step.storyId) + " (" + step.storyId + ") · " + step.acId + " · Actor " + (persona ? persona.name : step.personaId) + " · Handoff " + step.handoff);
      });
      lines.push("");
    });
    lines.push("## KPIs", "");
    const kpisByDashboard = {};
    kpis.forEach((k) => { (kpisByDashboard[k.dashboardId] = kpisByDashboard[k.dashboardId] || []).push(k); });
    dashboards.forEach((dash) => {
      lines.push("### " + dash.id + " — " + dash.name);
      lines.push("- Audience: " + dash.audience + " · Reports: " + dash.reports);
      lines.push(dash.purpose);
      (kpisByDashboard[dash.id] || []).forEach((kpi) => {
        lines.push("- " + kpi.id + " — " + kpi.name + " · Success factor: " + kpi.successFactor + " · Stages: " + (kpi.stageIds || []).join(", ") + " · Baseline: " + kpi.baseline + " · Target: " + kpi.target);
        lines.push("  - Formula: " + kpi.formula);
        lines.push("  - Guardrail: " + kpi.guardrail);
      });
      lines.push("");
    });
    lines.push("## Capabilities", "");
    DATA.capabilities.forEach((cap) => {
      lines.push("### " + cap.id + " — " + cap.name);
      lines.push("- Stage: " + cap.primaryStageId + " · Route: " + cap.route + " · Disposition: " + cap.disposition);
      lines.push("- " + cap.whatItDoes);
      lines.push("- Prerequisites: " + cap.prerequisites);
      lines.push("- Limits: " + cap.limits, "");
    });
    lines.push("## Stories", "");
    DATA.stories.forEach((story) => { lines.push(storyMarkdown(story), "", "---", ""); });
    lines.push("## Sources", "");
    DATA.sources.forEach((s) => lines.push("- " + s.id + " — " + s.title + " — " + s.url + " (last checked " + s.lastChecked + ")"));
    lines.push("", "## Decisions", "");
    DATA.decisions.forEach((d) => lines.push("- " + d.id + " — " + d.statement));
    return lines.join("\n");
  }

  let toastTimer = null;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
  }

  function copyText(text, label) {
    const done = () => showToast(t("toast.copied", { label: label }));
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, done) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-100vw";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); done(); } catch (e) { showToast(t("toast.copyFailed")); }
    ta.remove();
  }

  function showCopyFallback(url) {
    if (copyFallback.hidden) copyFallbackOpener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    copyFallbackInput.value = url;
    copyFallback.hidden = false;
    copyFallbackInput.focus();
    copyFallbackInput.select();
  }

  function closeCopyFallback() {
    if (copyFallback.hidden) return;
    copyFallback.hidden = true;
    if (copyFallbackOpener && typeof copyFallbackOpener.focus === "function") copyFallbackOpener.focus();
    copyFallbackOpener = null;
  }

  function copyLink(url, label) {
    const done = () => showToast(t("toast.linkCopied", { label: label }));
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(url).then(done).catch(() => showCopyFallback(url));
    } else {
      showCopyFallback(url);
    }
  }

  function useLinks() {
    const abs = (p) => new URL(p, location.href).href;
    const tree = t("site.githubTreeBase");
    return {
      json: { href: abs("data/delivery-guide-data.json"), label: t("useAi.json"), actions: ["copy", "open", "download"] },
      markdown: { href: abs("delivery-guide.md"), label: t("useAi.markdown"), actions: ["copy", "open", "download"] },
      llms: { href: abs("llms.txt"), label: t("useAi.llms"), actions: ["copy", "open"] },
      buildSpecs: { href: tree + "build-spec/build-specs/", label: t("useAi.buildSpecs"), actions: ["copy", "open"] },
      e2eScripts: { href: tree + "build-spec/e2e/", label: t("useAi.e2eScripts"), actions: ["copy", "open"] },
      sourceCsv: { href: tree + "data/source/", label: t("useAi.sourceCsv"), actions: ["copy", "open"] }
    };
  }

  function renderUseMenu() {
    const links = useLinks();
    exportMenu.innerHTML = Object.keys(links).map((key) => {
      const item = links[key];
      const buttons = [];
      if (item.actions.includes("copy")) buttons.push('<button type="button" class="menu-link" data-copy-link="' + esc(key) + '">' + esc(t("useAi.copyLink")) + "</button>");
      if (item.actions.includes("open")) buttons.push('<a class="menu-link" href="' + esc(item.href) + '" target="_blank" rel="noopener">' + esc(t("useAi.open")) + "</a>");
      if (item.actions.includes("download")) buttons.push('<a class="menu-link" href="' + esc(item.href) + '" download>' + esc(t("useAi.download")) + "</a>");
      return '<div class="menu-group"><div class="menu-group-title">' + esc(item.label) + '</div><div class="menu-row">' + buttons.join("") + "</div></div>";
    }).join("");
  }

  function journeyCard(journey) {
    const steps = stepsByJourney[journey.id] || [];
    const persona = personas[journey.personaId];
    const stageChips = (journey.stageIds || []).map((sid) => chip(sid, "#/stages/" + encodeURIComponent(sid), stages[sid] ? stages[sid].name : sid)).join(" ");
    const meta = badge(persona ? persona.name : journey.personaId) +
      badge(UIC.plural("unit.steps", steps.length)) +
      badge(UIC.plural("unit.stories", (journey.storyIds || []).length));
    return card({
      href: "#/journeys/" + encodeURIComponent(journey.id),
      innerLinks: true,
      className: "journey-card",
      eyebrow: journey.id,
      title: journey.name,
      text: journey.narrative,
      extra: '<div class="link-row">' + stageChips + "</div>",
      meta: meta
    });
  }

  function renderOverview() {
    const c = DATA.meta.counts;
    const gapCount = c.gapCount || 0;
    const coverageText = gapCount ? t("overview.banner.gap", { gapCount: gapCount }) : t("overview.banner.ok", { covered: c.coveredCapabilities, inScope: c.inScopeCapabilities });
    const keyStats = [
      statTile({ num: c.stages, label: t("stat.stages"), href: "#/stages" }),
      statTile({ num: c.journeys, label: t("stat.journeys"), href: "#/journeys" }),
      statTile({ num: c.stories, label: t("stat.stories"), href: "#/stories" }),
      statTile({ num: c.acceptanceCriteria, label: t("stat.acceptanceCriteria"), href: "#/stories" })
    ].join("");
    const secondary = [
      (c.capabilities || 0) + " " + t("stat.capabilities"),
      (c.screens || 0) + " " + t("stat.screens"),
      (c.dataEntities || 0) + " " + t("stat.dataEntities"),
      (c.sources || 0) + " " + t("stat.sources")
    ].map((s) => "<span>" + esc(s) + "</span>").join("");
    const stagePath = '<ol class="stage-path" aria-label="' + esc(t("overview.path.label")) + '">' + DATA.stages.map((stage, index) =>
      '<li class="stage-path-item"><a href="#/stages/' + esc(stage.id) + '"><span class="stage-path-no">' + (index + 1) + "</span>" + esc(stage.name) + "</a></li>").join("") + "</ol>";
    view.innerHTML = `
      <section class="hero">
        <div>
          <div class="eyebrow">${esc(t("overview.eyebrow"))}</div>
          <h1>${esc(t("overview.title"))}</h1>
          <p>${esc(t("overview.lead", { stages: c.stages, stories: c.stories, acceptanceCriteria: c.acceptanceCriteria, journeys: c.journeys }))}</p>
        </div>
        <div class="hero-note"><strong>${esc(t("overview.note.title"))}</strong>${esc(t("overview.note.body"))}</div>
      </section>
      ${banner({ kind: gapCount ? "gap" : "ok", strong: t("overview.banner.label"), text: coverageText })}
      <div class="stats">${keyStats}</div>
      <div class="stats-secondary">${secondary}</div>
      ${sectionHead({ eyebrow: t("overview.stages.eyebrow"), title: t("overview.stages.title"), lead: t("overview.stages.lead") })}
      ${stagePath}
      ${sectionHead({ eyebrow: t("overview.journeys.eyebrow"), title: t("overview.journeys.title"), lead: t("overview.journeys.lead") })}
      <div class="card-grid">${journeys.map(journeyCard).join("")}</div>
      <a class="btn browse-all" href="#/stories">${esc(t("overview.browseStories", { count: c.stories }))}</a>
    `;
  }

  function renderStages(id, anchor) {
    if (!id) {
      view.innerHTML = `
        <a class="back-link" href="#/overview">${esc(t("back.overview"))}</a>
        ${sectionHead({ eyebrow: t("stages.eyebrow"), title: t("stages.title"), lead: t("stages.lead") })}
        <div class="card-grid">${DATA.stages.map((stage) => card({
          href: "#/stages/" + encodeURIComponent(stage.id),
          className: "stage-card",
          eyebrow: stage.id,
          title: stage.name,
          text: stage.narrative,
          metaClass: "stage-meta",
          meta: badge(UIC.plural("unit.capabilities", stage.capabilityIds.length)) +
            badge(UIC.plural("unit.stories", stage.storyIds.length)) +
            (stage.screenIds && stage.screenIds.length ? badge(UIC.plural("unit.screens", stage.screenIds.length)) : "") +
            (stage.dataEntityIds && stage.dataEntityIds.length ? badge(UIC.plural("unit.dataEntities", stage.dataEntityIds.length)) : "")
        })).join("")}</div>`;
      return;
    }
    const stage = stages[id];
    if (!stage) { view.innerHTML = '<a class="back-link" href="#/stages">' + esc(t("back.stages")) + "</a>" + banner({ kind: "gap", strong: t("error.stage", { id: id }), text: "" }); return; }
    const stageCaps = stage.capabilityIds.map((cid) => capabilities[cid]).filter(Boolean);
    const stageStories = stage.storyIds.map((sid) => stories[sid]).filter(Boolean);
    const stageScreens = (stage.screenIds || []).map((sid) => screens[sid]).filter(Boolean);
    const stageEntities = (stage.dataEntityIds || []).map((eid) => dataEntities[eid]).filter(Boolean);
    const stageJourneys = journeysFor("stageId", stage.id);
    const stageKpis = kpisForStageIds([stage.id]);
    const capCards = stageCaps.map((cap) => card({
      className: "capability-card",
      id: cap.id,
      eyebrow: cap.id + " · " + cap.disposition,
      title: cap.name,
      text: cap.whatItDoes,
      meta: routeBadge(cap.route) + badge(cap.evidenceStatus) + badge(cap.verificationStatus, "badge-notrun"),
      extra: '<details class="small"><summary>' + esc(t("stage.meta.details")) + "</summary><p><strong>" + esc(t("stage.meta.prerequisites")) + ":</strong> " + esc(cap.prerequisites) + "</p><p><strong>" + esc(t("stage.meta.limits")) + ":</strong> " + esc(cap.limits) + "</p><p><strong>" + esc(t("stage.meta.related")) + ":</strong> " + esc((cap.relatedObjects || []).join("; ")) + "</p></details>" +
        '<p class="small"><strong>' + esc(t("stage.meta.stories")) + "</strong> " + cap.storyIds.map((sid) => chip(sid, "#/stories/" + encodeURIComponent(sid))).join(" ") + "</p>" +
        '<p class="small"><strong>' + esc(t("stage.meta.sources")) + "</strong> " + sourceLinks(cap.sourceIds) + "</p>"
    })).join("");
    const screensTable = stageScreens.length ? '<div class="detail-section"><h2>' + esc(t("stage.screens.title")) + '</h2><p class="muted small">' + esc(t("stage.screens.note")) + '</p>' +
      dataTable(
        [t("table.screens.id"), t("table.screens.screen"), t("table.screens.purpose"), t("table.screens.states"), t("table.screens.capabilities"), t("table.screens.entities"), t("table.screens.sources")],
        stageScreens.map((scr) => [
          scr.hasScreenSpec ? chip(scr.id, "#/screens/" + encodeURIComponent(scr.id)) : '<span class="mono">' + esc(scr.id) + "</span>",
          "<strong>" + esc(scr.title) + '</strong><br><span class="muted mono">' + esc(scr.route) + "</span>",
          esc(scr.purpose),
          (scr.keyStates || []).map((s) => badge(s)).join(" "),
          (scr.relatedCapabilityIds || []).map((cid) => chip(cid)).join(" "),
          (scr.dataEntityIds || []).map((eid) => chip(eid, null, dataEntities[eid] ? dataEntities[eid].name : eid)).join(" "),
          sourceLinks(scr.sourceIds)
        ])
      ) + "</div>" : "";
    const entitiesTable = stageEntities.length ? '<div class="detail-section"><h2>' + esc(t("stage.entities.title")) + "</h2>" +
      dataTable(
        [t("table.entities.id"), t("table.entities.object"), t("table.entities.role"), t("table.entities.meaning"), t("table.entities.example"), t("table.entities.source")],
        stageEntities.map((ent) => [
          '<span class="mono">' + esc(ent.id) + "</span>",
          "<strong>" + esc(ent.name) + '</strong><br><span class="muted mono">' + esc(ent.apiName) + "</span>" + (ent.subcategory ? '<br><span class="muted small">' + esc(ent.subcategory) + "</span>" : ""),
          badge(ent.role) + '<br><span class="muted small">' + esc(ent.classification) + "</span>",
          esc(ent.meaning),
          esc(ent.example) + (ent.notes ? '<br><span class="muted small">' + esc(ent.notes) + "</span>" : ""),
          (ent.sourceUrl ? '<a class="source-link" href="' + esc(ent.sourceUrl) + '" target="_blank" rel="noopener">' + esc(t("sources.entityReference")) + "</a><br>" : "") + sourceLinks(ent.sourceIds)
        ])
      ) + "</div>" : "";
    const journeyLinks = stageJourneys.length ? '<div class="link-row">' + stageJourneys.map((item) => chip(t("trace.journeyStep", { journeyId: item.journey.id, stepNo: item.steps.join(", ") }), "#/journeys/" + encodeURIComponent(item.journey.id), item.journey.name)).join(" ") + "</div>" : '<p class="muted">' + esc(t("stage.journeys.none")) + "</p>";
    view.innerHTML = `
      <a class="back-link" href="#/stages">${esc(t("back.stages"))}</a>
      <div class="story-detail-head"><div class="eyebrow">${esc(t("stage.eyebrow", { id: stage.id }))}</div><h1>${esc(stage.name)}</h1><p class="muted">${esc(stage.narrative)}</p>
        <div class="story-meta">${stage.primaryPersonaIds.map((pid) => personaChip(pid)).join(" ")}</div></div>
      <div class="detail-section"><h2>${esc(t("stage.capabilities.title"))}</h2><div class="card-grid">${capCards}</div></div>
      <div class="detail-section"><h2>${esc(t("stage.journeys.title"))}</h2>${journeyLinks}</div>
      <div class="detail-section"><h2>${esc(t("kpis.related"))}</h2>${kpiSection(stageKpis)}</div>
      ${screensTable}
      ${entitiesTable}
      <div class="detail-section"><h2>${esc(t("stage.stories.title"))}</h2><div class="card-grid">${stageStories.map(storyCard).join("")}</div></div>`;
  }

  function storyCard(story) {
    const capNames = story.capabilityIds.map((cid) => capabilities[cid] ? capabilities[cid].name : cid).join(", ");
    const journeyIds = journeysFor("storyId", story.id).map((x) => x.journey.id);
    const meta = routeBadge(story.route) +
      badge(UIC.plural("unit.acs", acsFor(story.id).length)) +
      story.capabilityIds.map((cid) => chip(cid, null, capabilities[cid] ? capabilities[cid].name : cid)).join(" ");
    const statusLine = '<span class="story-status-line">' + statusBadge(story.status) + '<span class="story-status-reason">' + esc(story.statusReason || "") + "</span></span>";
    return card({
      href: "#/stories/" + encodeURIComponent(story.id),
      className: "story-card",
      eyebrow: story.id,
      title: story.title,
      titleTag: "div",
      titleClass: "story-title",
      text: story.userStory,
      textClass: "story-goal",
      meta: statusLine + meta,
      attrs: {
        "data-search": (story.id + " " + story.title + " " + story.userStory + " " + story.scope + " " + capNames).toLowerCase(),
        "data-stage": story.stageId,
        "data-persona": story.personaId,
        "data-capabilities": story.capabilityIds.join(" "),
        "data-journeys": journeyIds.join(" "),
        "data-status": story.status
      }
    });
  }

  function filterSelect(id, label, allLabel, options, value) {
    const opts = ['<option value="">' + esc(allLabel) + "</option>"].concat(options.map((o) => '<option value="' + esc(o[0]) + '"' + (o[0] === value ? " selected" : "") + ">" + esc(o[1]) + "</option>"));
    return '<label class="filter-field"><span>' + esc(label) + '</span><select id="' + esc(id) + '" aria-label="' + esc(label) + '">' + opts.join("") + "</select></label>";
  }

  function renderStories(id, params, anchor) {
    if (!id) {
      const state = {
        stage: params.get("stage") || "",
        persona: params.get("persona") || "",
        capability: params.get("capability") || "",
        journey: params.get("journey") || "",
        status: params.get("status") || "",
        q: params.get("q") || ""
      };
      const stageOpts = DATA.stages.map((s) => [s.id, s.name]);
      const personaOpts = DATA.personas.map((p) => [p.id, p.name]);
      const capOpts = DATA.capabilities.map((c) => [c.id, c.id + " — " + c.name]);
      const journeyOpts = journeys.map((j) => [j.id, j.id + " — " + j.name]);
      const statusOpts = STATUS_ORDER.map((s) => [s, statusLabel(s)]);
      const statusCounts = '<div class="legend status-counts"><span class="legend-title">' + esc(t("stories.statusCounts")) + "</span>" +
        STATUS_ORDER.map((s) => {
          const n = DATA.stories.filter((x) => x.status === s).length;
          return statusBadge(s, t("stories.statusCountItem", { status: statusLabel(s), count: n }));
        }).join("") + "</div>";
      const legend = '<div class="legend"><span class="legend-title">' + esc(t("stories.legend.title")) + "</span>" +
        badge(t("stories.legend.route"), "badge-route") + badge(t("stories.legend.notRun"), "badge-notrun") +
        badge(t("stories.legend.acPositive"), "badge-ac-positive") + badge(t("stories.legend.acNegative"), "badge-ac-negative") +
        badge(t("stories.legend.acBoundary"), "badge-ac-boundary") + badge(t("stories.legend.acFailure"), "badge-ac-failure") +
        badge(t("stories.legend.acPermission"), "badge-ac-permission") + "</div>";
      view.innerHTML = `
        <a class="back-link" href="#/overview">${esc(t("back.overview"))}</a>
        ${sectionHead({ eyebrow: t("stories.eyebrow"), title: t("stories.title"), lead: t("stories.lead") })}
        ${statusCounts}
        ${legend}
        <div class="story-list-tools"><label class="search"><span class="muted">${esc(t("stories.search.label"))}</span><input id="storySearch" type="search" placeholder="${esc(t("stories.search.placeholder"))}" aria-label="${esc(t("stories.search.label"))}" value="${esc(state.q)}"></label><span id="storyCount" class="muted small"></span></div>
        <div class="filters">${filterSelect("filterStage", t("stories.filter.stage"), t("stories.filter.allStages"), stageOpts, state.stage)}${filterSelect("filterPersona", t("stories.filter.persona"), t("stories.filter.allPersonas"), personaOpts, state.persona)}${filterSelect("filterCapability", t("stories.filter.capability"), t("stories.filter.allCapabilities"), capOpts, state.capability)}${filterSelect("filterJourney", t("stories.filter.journey"), t("stories.filter.allJourneys"), journeyOpts, state.journey)}${filterSelect("filterStatus", t("stories.filter.status"), t("stories.filter.allStatuses"), statusOpts, state.status)}</div>
        <div id="storyCards" class="card-grid">${DATA.stories.map(storyCard).join("")}</div>
        <div id="storyEmpty" hidden>${emptyState({ message: t("stories.empty"), actionLabel: t("stories.clearFilters") })}</div>`;
      const input = document.getElementById("storySearch");
      const count = document.getElementById("storyCount");
      const cards = Array.from(document.querySelectorAll("#storyCards .story-card"));
      const empty = document.getElementById("storyEmpty");
      const selects = {
        stage: document.getElementById("filterStage"),
        persona: document.getElementById("filterPersona"),
        capability: document.getElementById("filterCapability"),
        journey: document.getElementById("filterJourney"),
        status: document.getElementById("filterStatus")
      };
      function syncHash() {
        const p = new URLSearchParams();
        if (selects.stage.value) p.set("stage", selects.stage.value);
        if (selects.persona.value) p.set("persona", selects.persona.value);
        if (selects.capability.value) p.set("capability", selects.capability.value);
        if (selects.journey.value) p.set("journey", selects.journey.value);
        if (selects.status.value) p.set("status", selects.status.value);
        if (input.value.trim()) p.set("q", input.value.trim());
        const qs = p.toString();
        history.replaceState(null, "", "#/stories" + (qs ? "?" + qs : ""));
      }
      function applyFilters() {
        const q = input.value.trim().toLowerCase();
        const stage = selects.stage.value;
        const persona = selects.persona.value;
        const capability = selects.capability.value;
        const journey = selects.journey.value;
        const status = selects.status.value;
        let visible = 0;
        cards.forEach((c) => {
          const match = (!q || (c.getAttribute("data-search") || "").includes(q)) &&
            (!stage || c.getAttribute("data-stage") === stage) &&
            (!persona || c.getAttribute("data-persona") === persona) &&
            (!capability || (" " + (c.getAttribute("data-capabilities") || "") + " ").includes(" " + capability + " ")) &&
            (!journey || (" " + (c.getAttribute("data-journeys") || "") + " ").includes(" " + journey + " ")) &&
            (!status || c.getAttribute("data-status") === status);
          c.style.display = match ? "" : "none";
          if (match) visible++;
        });
        count.textContent = t("stories.count", { visible: visible, total: DATA.stories.length });
        empty.hidden = visible !== 0;
        syncHash();
      }
      input.addEventListener("input", applyFilters);
      Object.values(selects).forEach((s) => s.addEventListener("change", applyFilters));
      const clearBtn = empty.querySelector("[data-clear-filters]");
      if (clearBtn) clearBtn.addEventListener("click", () => {
        input.value = "";
        Object.values(selects).forEach((s) => { s.value = ""; });
        applyFilters();
      });
      applyFilters();
      return;
    }
    const story = stories[id];
    if (!story) { view.innerHTML = '<a class="back-link" href="#/stories">' + esc(t("back.stories")) + "</a>" + banner({ kind: "gap", strong: t("story.notFound", { id: id }), text: "" }); return; }
    const acs = acsFor(story.id);
    const persona = personas[story.personaId];
    const stage = stages[story.stageId];
    const traceRows = [
      { label: t("trace.stage"), html: '<a href="#/stages/' + esc(story.stageId) + '">' + esc(stage ? stage.name : story.stageId) + "</a>" },
      { label: t("trace.screens"), html: (story.screenIds || []).map((sid) => chip(sid, "#/stages/" + esc((screens[sid] || {}).primaryStageId || story.stageId))).join(" ") || esc(t("trace.dash")) },
      { label: t("trace.persona"), html: personaChip(story.personaId) },
      { label: t("trace.capabilities"), html: story.capabilityIds.map((cid) => chip(cid, "#/stages/" + esc((capabilities[cid] || {}).primaryStageId || story.stageId) + "#" + esc(cid))).join(" ") },
      { label: t("kpis.related"), html: kpiChips(kpisForStageIds([story.stageId])) },
      { label: t("trace.journeys"), html: journeysFor("storyId", story.id).map((item) => '<a class="chip" href="#/journeys/' + esc(item.journey.id) + '">' + esc(t("trace.journeyStep", { journeyId: item.journey.id, stepNo: item.steps.join(", ") })) + "</a>").join(" ") || esc(t("trace.dash")) },
      { label: t("trace.requirementSource"), html: decisionLink(story.requirementSource) },
      { label: t("trace.applicability"), value: story.applicability },
      { label: t("trace.docs"), html: sourceLinks(story.docRefs) },
      { label: t("trace.evidence"), value: story.evidenceStatus },
      { label: t("trace.verification"), value: story.verificationStatus }
    ];
    view.innerHTML = `
      <a class="back-link" href="#/stories">${esc(t("back.stories"))}</a>
      <div class="story-detail-head">
        <div class="eyebrow">${esc(t("story.eyebrow", { id: story.id, status: story.status }))}</div>
        <h1>${esc(story.title)}</h1>
        <p class="muted">${esc(story.userStory)}</p>
        <div class="story-meta"><span class="story-status-line">${statusBadge(story.status)}<span class="story-status-reason">${esc(story.statusReason || "")}</span></span>${routeBadge(story.route)}${badge(story.evidenceStatus)}${badge(story.verificationStatus, "badge-notrun")}</div>
        <div class="story-actions">${button({ label: t("story.copyGherkin"), attrs: { "data-copy-gherkin": story.id } })}${button({ label: t("story.copyMarkdown"), attrs: { "data-copy-markdown": story.id } })}${button({ label: t("story.copyLink"), attrs: { "data-copy-story-link": story.id } })}${button({ label: t("story.openBuildSpec"), href: t("site.githubBase") + "build-spec/build-specs/" + story.id + ".yaml", target: "_blank", rel: "noopener" })}${button({ label: t("story.copyBuildSpec"), attrs: { "data-copy-build-spec": story.id } })}</div>
      </div>
      <div class="detail-grid">
        <div>
          <div class="detail-section"><h2>${esc(t("story.scope"))}</h2><p>${esc(story.scope)}</p><h3>${esc(t("story.outOfScope"))}</h3><p>${esc(story.outOfScope)}</p></div>
          <div class="detail-section"><h2>${esc(t("story.acs"))}</h2>
            ${acs.map((ac) => acCard({ id: ac.id, type: ac.type, verification: ac.verificationStatus, asA: acActor(ac), scenario: ac.scenario, given: ac.given, when: ac.when, then: ac.then, gherkin: gherkinForAc(ac) })).join("")}
          </div>
        </div>
        <aside>
          ${card({ className: "detail-section trace-card", title: t("story.traceability"), titleTag: "h2", titleClass: "card-title", extra: kv(traceRows) })}
        </aside>
      </div>`;
    view.querySelectorAll("[data-copy-gherkin]").forEach((btn) => btn.addEventListener("click", () => copyText(gherkinForStory(story), t("copy.label.gherkin", { id: story.id }))));
    view.querySelectorAll("[data-copy-markdown]").forEach((btn) => btn.addEventListener("click", () => copyText(storyMarkdown(story), t("copy.label.markdown", { id: story.id }))));
    view.querySelectorAll("[data-copy-story-link]").forEach((btn) => btn.addEventListener("click", () => {
      const url = new URL(location.pathname + "#/stories/" + story.id, location.origin).href;
      copyLink(url, t("copy.label.storyLink", { id: story.id }));
    }));
    view.querySelectorAll("[data-copy-build-spec]").forEach((btn) => btn.addEventListener("click", async () => {
      const url = "build-spec/build-specs/" + encodeURIComponent(story.id) + ".yaml";
      const label = t("copy.label.buildSpec", { id: story.id });
      if (window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
        try {
          await navigator.clipboard.write([new window.ClipboardItem({ "text/plain": fetch(url, { cache: "no-store" }).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.blob(); }) })]);
          showToast(t("toast.copied", { label: label }));
          return;
        } catch (err) { /* fall back to fetch then copy */ }
      }
      try {
        const res = await fetch(url, { cache: "no-store" });
        if (!res.ok) throw new Error(story.id + " " + res.status);
        copyText(await res.text(), label);
      } catch (err) {
        showToast(t("toast.copyFailed"));
      }
    }));
    if (params && params.get("ac")) {
      const targetId = params.get("ac");
      requestAnimationFrame(() => {
        const target = document.getElementById(targetId);
        if (target) { target.classList.add("target"); target.scrollIntoView({ block: "start" }); }
      });
    }
  }

  function renderJourneys(id, anchor) {
    if (!id) {
      view.innerHTML = `
        <a class="back-link" href="#/overview">${esc(t("back.overview"))}</a>
        ${sectionHead({ eyebrow: t("journeys.eyebrow"), title: t("journeys.title"), lead: t("journeys.lead") })}
        <div class="card-grid">${journeys.map(journeyCard).join("")}</div>`;
      return;
    }
    const journey = journeyById[id];
    if (!journey) { view.innerHTML = '<a class="back-link" href="#/journeys">' + esc(t("back.journeys")) + "</a>" + banner({ kind: "gap", strong: t("error.journey", { id: id }), text: "" }); return; }
    const steps = stepsByJourney[journey.id] || [];
    const persona = personas[journey.personaId];
    const scriptFile = t("journeys.scriptPath", { id: journey.id });
    const scriptUrl = t("site.githubBase") + scriptFile;
    const journeyKpis = kpisForStageIds(journey.stageIds || []);
    const stepHtml = steps.map((step) => journeyStep({
      no: step.stepNo,
      stageName: stages[step.stageId] ? stages[step.stageId].name : step.stageId,
      personaName: personas[step.personaId] ? personas[step.personaId].name : step.personaId,
      storyId: step.storyId,
      storyTitle: stories[step.storyId] ? stories[step.storyId].title : step.storyId,
      acId: step.acId,
      acScenario: acMap[step.acId] ? acMap[step.acId].scenario : "",
      handoff: step.handoff
    })).join("");
    view.innerHTML = `
      <a class="back-link" href="#/journeys">${esc(t("back.journeys"))}</a>
      <div class="journey-head">
        <div class="eyebrow">${esc(journey.id)} · ${esc(persona ? persona.name : journey.personaId)}</div>
        <h1>${esc(journey.name)}</h1>
        <p class="muted">${esc(journey.narrative)}</p>
        <div class="journey-meta"><a class="chip" href="#/personas/${esc(journey.personaId)}">${esc(t("journeys.persona", { persona: persona ? persona.name : journey.personaId }))}</a>${badge(UIC.plural("unit.steps", steps.length))}${badge(UIC.plural("unit.stories", (journey.storyIds || []).length))}</div>
        <div class="journey-actions">${button({ label: t("journeys.copyMarkdown"), attrs: { "data-copy-journey": journey.id } })}<a class="journey-script" href="${esc(scriptUrl)}" target="_blank" rel="noopener">${esc(t("journeys.scriptLink", { file: scriptFile }))}</a></div>
      </div>
      <ol class="journey-steps">${stepHtml}</ol>
      ${journey.demoScenario ? '<div class="detail-section journey-demo"><h2>' + esc(t("journeys.demo")) + "</h2><p>" + esc(journey.demoScenario) + "</p></div>" : ""}
      <div class="detail-section"><h2>${esc(t("kpis.related"))}</h2>${kpiSection(journeyKpis)}</div>`;
    const btn = view.querySelector("[data-copy-journey]");
    if (btn) btn.addEventListener("click", () => copyText(journeyMarkdown(journey), t("copy.label.journeyMarkdown", { id: journey.id })));
  }

  function renderKpis(id) {
    if (!id) {
      const grouped = dashboards.map((db) => {
        const list = kpis.filter((k) => k.dashboardId === db.id);
        const cards = list.map((kpi) => card({
          href: "#/kpis/" + encodeURIComponent(kpi.id),
          className: "kpi-card",
          eyebrow: kpi.id + " · " + db.name,
          title: kpi.name,
          text: kpi.successFactor,
          meta: badge(kpi.evidenceStatus) + badge(kpi.verificationStatus, "badge-notrun")
        })).join("");
        return `<div class="detail-section"><div class="eyebrow">${esc(db.id)} · ${esc(t("kpis.dashboard.audience", { audience: db.audience }))}</div><h2>${esc(db.name)}</h2><p class="muted">${esc(db.purpose)}</p><p class="small"><strong>${esc(t("kpis.dashboard.reports"))}</strong> ${esc(db.reports)}</p><div class="story-meta">${badge(UIC.plural("unit.kpis", list.length))}</div><div class="card-grid">${cards}</div></div>`;
      }).join("");
      view.innerHTML = `
        <a class="back-link" href="#/overview">${esc(t("back.overview"))}</a>
        ${sectionHead({ eyebrow: t("kpis.eyebrow"), title: t("kpis.title"), lead: t("kpis.lead") })}
        ${grouped}`;
      return;
    }
    const kpi = kpisById[id];
    if (!kpi) { view.innerHTML = '<a class="back-link" href="#/kpis">' + esc(t("back.kpis")) + "</a>" + banner({ kind: "gap", strong: t("error.kpi", { id: id }), text: "" }); return; }
    const dash = dashboardsById[kpi.dashboardId];
    const stageLinks = (kpi.stageIds || []).map((sid) => chip(sid, "#/stages/" + encodeURIComponent(sid), stages[sid] ? stages[sid].name : sid)).join(" ");
    const derivedJourneys = (kpi.journeyIds || []).map((jid) => journeyById[jid]).filter(Boolean);
    const derivedStories = (kpi.storyIds || []).map((sid) => stories[sid]).filter(Boolean);
    const asideRows = [
      { label: t("kpis.detail.successFactor"), value: kpi.successFactor },
      { label: t("kpis.detail.dashboard"), html: dash ? '<a href="#/kpis">' + esc(dash.id + " — " + dash.name) + "</a>" : esc(kpi.dashboardId) },
      { label: t("kpis.detail.audience"), value: dash ? dash.audience : "" },
      { label: t("kpis.detail.stages"), html: stageLinks || esc(t("trace.dash")) },
      { label: t("kpis.detail.baseline"), value: kpi.baseline },
      { label: t("kpis.detail.target"), value: kpi.target },
      { label: t("kpis.detail.dataSource"), value: kpi.dataSource },
      { label: t("kpis.detail.sources"), html: sourceLinks(kpi.sourceIds) },
      { label: t("kpis.detail.evidence"), value: kpi.evidenceStatus },
      { label: t("kpis.detail.verification"), value: kpi.verificationStatus }
    ];
    view.innerHTML = `
      <a class="back-link" href="#/kpis">${esc(t("back.kpis"))}</a>
      <div class="story-detail-head"><div class="eyebrow">${esc(kpi.id + " · " + (dash ? dash.name : kpi.dashboardId))}</div><h1>${esc(kpi.name)}</h1><p class="muted">${esc(kpi.successFactor)}</p><div class="story-meta">${badge(kpi.evidenceStatus)}${badge(kpi.verificationStatus, "badge-notrun")}</div></div>
      <div class="detail-grid">
        <div>
          <div class="detail-section"><h2>${esc(t("kpis.detail.measures"))}</h2><p>${esc(kpi.measures)}</p></div>
          <div class="detail-section"><h2>${esc(t("kpis.detail.formula"))}</h2><p>${esc(kpi.formula)}</p></div>
          <div class="detail-section"><h2>${esc(t("kpis.detail.guardrail"))}</h2><p>${esc(kpi.guardrail)}</p></div>
          <div class="detail-section"><h2>${esc(t("kpis.detail.journeys"))}</h2>${derivedJourneys.length ? '<div class="link-row">' + derivedJourneys.map((j) => chip(j.id + " — " + j.name, "#/journeys/" + encodeURIComponent(j.id))).join(" ") + "</div>" : '<p class="muted small">' + esc(t("kpis.none")) + "</p>"}</div>
          <div class="detail-section"><h2>${esc(t("kpis.detail.stories"))}</h2>${derivedStories.length ? '<div class="card-grid">' + derivedStories.map(storyCard).join("") + "</div>" : '<p class="muted small">' + esc(t("kpis.none")) + "</p>"}</div>
        </div>
        <aside>${card({ className: "detail-section trace-card", title: t("kpis.detail.dashboard"), titleTag: "h2", titleClass: "card-title", extra: kv(asideRows) })}</aside>
      </div>`;
  }

  function renderPersona(id) {
    const persona = personas[id];
    if (!persona) { view.innerHTML = '<a class="back-link" href="#/overview">' + esc(t("back.overview")) + "</a>" + banner({ kind: "gap", strong: t("error.persona", { id: id }), text: "" }); return; }
    const pStages = DATA.stages.filter((s) => (s.primaryPersonaIds || []).includes(id));
    const pJourneys = journeys.filter((j) => j.personaId === id);
    const pStories = DATA.stories.filter((s) => s.personaId === id);
    const stageChips = pStages.length ? pStages.map((s) => chip(s.name, "#/stages/" + encodeURIComponent(s.id))).join(" ") : '<span class="muted">' + esc(t("trace.dash")) + "</span>";
    const journeyChips = pJourneys.length ? pJourneys.map((j) => chip(j.id + " — " + j.name, "#/journeys/" + encodeURIComponent(j.id))).join(" ") : '<span class="muted">' + esc(t("trace.dash")) + "</span>";
    view.innerHTML = `
      <a class="back-link" href="#/overview">${esc(t("back.overview"))}</a>
      <div class="story-detail-head"><div class="eyebrow">${esc(t("persona.eyebrow"))} · ${esc(persona.id)}</div><h1>${esc(persona.name)}</h1><p class="muted">${esc(persona.role)}</p></div>
      <div class="detail-grid">
        <div>
          <div class="detail-section"><h2>${esc(t("persona.goals"))}</h2><p>${esc(persona.goals || t("trace.dash"))}</p></div>
          <div class="detail-section"><h2>${esc(t("persona.challenges"))}</h2><p>${esc(persona.challenges || t("trace.dash"))}</p></div>
          <div class="detail-section"><h2>${esc(t("persona.stories"))}</h2>${pStories.length ? '<div class="card-grid">' + pStories.map(storyCard).join("") + "</div>" : '<p class="muted small">' + esc(t("trace.dash")) + "</p>"}</div>
        </div>
        <aside>${card({ className: "detail-section trace-card", title: t("persona.details"), titleTag: "h2", titleClass: "card-title", extra: kv([
          { label: t("persona.role"), value: persona.role },
          { label: t("persona.stages"), html: stageChips },
          { label: t("persona.journeys"), html: journeyChips }
        ]) })}</aside>
      </div>`;
  }

  function renderCoverage() {
    const c = DATA.meta.counts;
    const gapCount = c.gapCount || 0;
    const percent = c.inScopeCapabilities ? Math.round((c.coveredCapabilities / c.inScopeCapabilities) * 100) : 0;
    const coverageBanner = gapCount
      ? banner({ kind: "gap", strong: t("coverage.gap.title"), text: t("coverage.gap.text", { gapCount: gapCount }) })
      : banner({ kind: "ok", strong: t("coverage.ok.title"), text: t("coverage.ok.text", { covered: c.coveredCapabilities, inScope: c.inScopeCapabilities }) });
    view.innerHTML = `
      <a class="back-link" href="#/overview">${esc(t("back.overview"))}</a>
      ${sectionHead({ eyebrow: t("coverage.eyebrow"), title: t("coverage.title"), lead: t("coverage.lead") })}
      ${coverageBanner}
      <div class="stats">
        ${statTile({ num: c.coveredCapabilities + "/" + c.inScopeCapabilities, label: t("coverage.stat.covered") })}
        ${statTile({ num: gapCount ? t("trace.dash") : percent + "%", label: t("coverage.stat.status") })}
        ${statTile({ num: c.stories, label: t("coverage.stat.stories") })}
        ${statTile({ num: c.acceptanceCriteria, label: t("coverage.stat.acs") })}
      </div>
      ${dataTable(
        [t("table.coverage.capability"), t("table.coverage.disposition"), t("table.coverage.stories"), t("table.coverage.decision"), t("table.coverage.gap")],
        DATA.coverage.map((row) => [
          "<strong>" + esc(row.capabilityId) + '</strong><br><span class="muted">' + esc(row.name) + "</span>",
          esc(row.disposition),
          row.storyIds.map((sid) => chip(sid, "#/stories/" + encodeURIComponent(sid))).join(" "),
          esc(row.decisionId || row.reason || t("trace.dash")),
          row.gapFlag ? badge(t("coverage.gapYes"), "status-gap") + '<br><span class="muted small">' + esc((row.gapReasons || []).join("; ")) + "</span>" : badge(t("coverage.gapNo"), "status-ok")
        ])
      )}`;
  }

  function renderSources() {
    view.innerHTML = `
      <a class="back-link" href="#/overview">${esc(t("back.overview"))}</a>
      ${sectionHead({ eyebrow: t("sources.eyebrow"), title: t("sources.title"), lead: t("sources.lead") })}
      ${dataTable(
        [t("table.sources.id"), t("table.sources.source"), t("table.sources.version"), t("table.sources.supports"), t("table.sources.limits"), t("table.sources.tier")],
        DATA.sources.map((s) => [
          '<span class="mono">' + esc(s.id) + "</span>",
          '<a class="source-link" href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.title) + '</a><br><span class="muted small">' + esc(s.category || "") + "</span>",
          esc(s.versionOrState) + '<br><span class="muted">' + esc(t("sources.checked", { date: s.lastChecked })) + "</span>",
          esc(s.supports) + '<br><span class="muted small">' + esc(t("sources.use", { use: (s.useFor || []).join(", ") })) + "<br>" + esc(t("sources.topics", { topics: (s.topics || []).join(", ") })) + "</span>",
          esc(s.limits),
          esc(s.authorityTier) + '<br><span class="muted">' + esc(s.status) + "</span>"
        ])
      )}
      ${sectionHead({ eyebrow: t("sources.decisions.eyebrow"), title: t("sources.decisions.title"), lead: t("sources.decisions.lead") })}
      ${dataTable(
        [t("table.decisions.id"), t("table.decisions.statement"), t("table.decisions.owner"), t("table.decisions.date"), t("table.decisions.status"), t("table.decisions.authority")],
        DATA.decisions.map((d) => [
          '<span class="mono">' + esc(d.id) + "</span>",
          esc(d.statement),
          esc(d.owner),
          esc(d.date),
          esc(d.status),
          esc(d.authority)
        ])
      )}`;
  }

  function acLink(aid) {
    const ac = acMap[aid];
    if (!ac) return '<span class="muted">' + esc(aid) + "</span>";
    return chip(aid, "#/stories/" + encodeURIComponent(ac.storyId) + "?ac=" + encodeURIComponent(aid), ac.scenario);
  }

  function componentTreeItem(node) {
    const children = Array.isArray(node.children) && node.children.length
      ? '<ul class="component-tree-list">' + node.children.map(componentTreeItem).join("") + "</ul>"
      : "";
    const lwr = node.lwrComponent
      ? '<div class="small">' + esc(t("table.screen.lwr")) + ": " + esc(node.lwrComponent) + (node.lwrSetting ? ' <span class="muted">' + esc(node.lwrSetting) + "</span>" : "") + "</div>"
      : "";
    return '<li class="component-tree-item" data-component-id="' + esc(node.id) + '">' +
      "<div><strong>" + esc(node.name || node.id) + '</strong> <span class="mono">' + esc(node.id) + "</span> " + badge(node.disposition || "") + "</div>" +
      lwr +
      (node.notes ? '<div class="muted small">' + esc(node.notes) + "</div>" : "") +
      (node.sourceIds && node.sourceIds.length ? '<div class="small">' + sourceLinks(node.sourceIds) + "</div>" : "") +
      children + "</li>";
  }

  function dataPointValue(dp) {
    const field = [dp.sourceObject, dp.sourceField].filter(Boolean).join(".");
    if (field) return '<span class="mono">' + esc(field) + "</span>";
    if (dp.copyKey) return '<span class="mono">' + esc(dp.copyKey) + '</span><br><span class="muted small">' + esc(t(dp.copyKey)) + "</span>";
    return '<span class="muted">' + esc(t("trace.dash")) + "</span>";
  }

  function screenDataPointRow(dp) {
    const help = dp.helpTextKey ? '<br><span class="muted small">' + esc(t(dp.helpTextKey)) + "</span>" : "";
    const status = dp.apiStatus
      ? badge(dp.apiStatus) + (dp.apiSourceId ? '<br><span class="small">' + sourceLinks([dp.apiSourceId]) + "</span>" : "")
      : badge(dp.kind || "");
    const acs = (dp.acIds || []).length ? dp.acIds.map(acLink).join(" ") : '<span class="muted">' + esc(t("trace.dash")) + "</span>";
    return [
      "<strong>" + esc(dp.name) + '</strong><br><span class="mono small">' + esc(dp.id) + "</span>" + help,
      esc(dp.sourceSystem || ""),
      dataPointValue(dp),
      status,
      acs
    ];
  }

  function renderScreens(id) {
    if (!id) {
      const list = DATA.screens || [];
      const stageName = (scr) => stages[scr.primaryStageId] ? stages[scr.primaryStageId].name : scr.primaryStageId;
      view.innerHTML = `
        <a class="back-link" href="#/overview">${esc(t("back.overview"))}</a>
        ${sectionHead({ eyebrow: t("nav.screens"), title: t("stage.screens.title"), lead: t("stage.screens.note") })}
        ${dataTable(
          [t("table.screens.id"), t("table.screens.screen"), t("table.screens.stage"), t("table.screens.purpose"), t("table.screens.states"), t("table.screens.capabilities"), t("table.screens.entities"), t("table.screens.sources")],
          list.map((scr) => [
            chip(scr.id, "#/screens/" + encodeURIComponent(scr.id)),
            "<strong>" + esc(scr.title) + '</strong><br><span class="muted mono">' + esc(scr.route) + "</span>",
            stages[scr.primaryStageId] ? chip(scr.primaryStageId, "#/stages/" + encodeURIComponent(scr.primaryStageId), stageName(scr)) : esc(stageName(scr)),
            esc(scr.purpose),
            (scr.keyStates || []).map((s) => badge(s)).join(" "),
            (scr.relatedCapabilityIds || []).map((cid) => chip(cid, null, capabilities[cid] ? capabilities[cid].name : cid)).join(" "),
            (scr.dataEntityIds || []).map((eid) => chip(eid, null, dataEntities[eid] ? dataEntities[eid].name : eid)).join(" "),
            sourceLinks(scr.sourceIds)
          ])
        )}`;
      return;
    }
    const scr = screens[id];
    if (!scr || !scr.hasScreenSpec) {
      view.innerHTML = '<a class="back-link" href="#/screens">' + esc(t("back.screens")) + '</a>' + banner({ kind: "gap", strong: t("screen.eyebrow", { id: id || "?" }), text: t("screen.spec.missing") });
      return;
    }
    const stage = stages[scr.primaryStageId];
    const stageName = stage ? stage.name : scr.primaryStageId;
    const backHref = "#/stages/" + encodeURIComponent(scr.primaryStageId);
    const personasHtml = (scr.personaIds || []).map(personaChip).join(" ") || '<span class="muted">' + esc(t("trace.dash")) + "</span>";
    const tree = scr.componentTree || [];
    const treeHtml = tree.length
      ? '<ul class="component-tree-list">' + tree.map(componentTreeItem).join("") + "</ul>"
      : '<p class="muted">' + esc(t("screen.component.empty")) + "</p>";
    const dps = scr.dataPoints || [];
    const dpTable = dps.length
      ? dataTable(
          [t("table.screen.name"), t("table.screen.source"), t("table.screen.value"), t("table.screen.status"), t("table.screen.acs")],
          dps.map(screenDataPointRow)
        )
      : '<p class="muted">' + esc(t("screen.dataPoints.empty")) + "</p>";
    const states = scr.states || [];
    const stateRows = states.map((st) => [
      badge(st.stateId),
      esc(st.trigger || ""),
      (st.disabledComponentIds || []).length ? st.disabledComponentIds.map((cid) => chip(cid)).join(" ") : '<span class="muted">' + esc(t("trace.dash")) + "</span>",
      st.messageKey ? esc(t(st.messageKey)) + '<br><span class="mono small">' + esc(st.messageKey) + "</span>" : '<span class="muted">' + esc(t("trace.dash")) + "</span>",
      esc(st.nextAction || ""),
      (st.acIds || []).length ? st.acIds.map(acLink).join(" ") : '<span class="muted">' + esc(t("trace.dash")) + "</span>"
    ]);
    const stateTable = states.length
      ? dataTable(
          [t("table.screen.state"), t("table.screen.trigger"), t("table.screen.disabled"), t("table.screen.message"), t("table.screen.nextAction"), t("table.screen.acs")],
          stateRows
        )
      : '<p class="muted">' + esc(t("screen.states.empty")) + "</p>";
    view.innerHTML = `
      <a class="back-link" href="${esc(backHref)}">${esc(t("back.screen", { stage: stageName }))}</a>
      <div class="story-detail-head">
        <div class="eyebrow">${esc(t("screen.eyebrow", { id: scr.id }))}</div>
        <h1>${esc(scr.title)}</h1>
        <div class="story-meta"><span class="muted small">${esc(t("screen.personas"))}:</span> ${personasHtml}</div>
      </div>
      <div class="detail-section"><h2>${esc(t("screen.purpose"))}</h2><p>${esc(scr.purpose)}</p></div>
      <div class="detail-section"><h2>${esc(t("screen.components.title"))}</h2>${treeHtml}</div>
      <div class="detail-section"><h2>${esc(t("screen.dataPoints.title"))}</h2>${dpTable}</div>
      <div class="detail-section"><h2>${esc(t("screen.states.title"))}</h2>${stateTable}</div>`;
  }

  function dashCell() {
    return '<span class="muted">' + esc(t("trace.dash")) + "</span>";
  }

  function renderScreenStates() {
    const rows = screenStates.map((st) => {
      const sid = st.screenId || "";
      const scr = screens[sid];
      const screenCell = scr ? chip(sid, "#/screens/" + encodeURIComponent(sid), scr.title) : '<span class="mono">' + esc(sid) + "</span>";
      const disabled = (st.disabledComponentIds || []).length ? st.disabledComponentIds.map((cid) => chip(cid)).join(" ") : dashCell();
      const message = st.messageKey ? esc(t(st.messageKey)) + '<br><span class="mono small">' + esc(st.messageKey) + "</span>" : dashCell();
      const acs = (st.acIds || []).length ? st.acIds.map(acLink).join(" ") : dashCell();
      return [screenCell, badge(st.stateId || ""), esc(st.trigger || ""), disabled, message, esc(st.nextAction || ""), acs];
    });
    view.innerHTML = `
      <a class="back-link" href="#/overview">${esc(t("back.overview"))}</a>
      ${sectionHead({ eyebrow: t("screenStates.eyebrow"), title: t("screenStates.title"), lead: t("screenStates.lead") })}
      ${screenStates.length ? dataTable(
        [t("table.screenStates.screen"), t("table.screenStates.state"), t("table.screenStates.trigger"), t("table.screenStates.disabled"), t("table.screenStates.message"), t("table.screenStates.nextAction"), t("table.screenStates.acs")],
        rows
      ) : emptyState({ message: t("screenStates.empty") })}`;
  }

  function renderComponents() {
    const rows = components.map((comp) => {
      const parents = (comp.parentIds || []).length ? comp.parentIds.map((pid) => chip(pid, (screens[pid] ? "#/screens/" + encodeURIComponent(pid) : null), screens[pid] ? screens[pid].title : pid)).join(" ") : dashCell();
      const lwr = comp.lwrComponent ? esc(comp.lwrComponent) + (comp.lwrSetting ? '<br><span class="muted small">' + esc(comp.lwrSetting) + "</span>" : "") : dashCell();
      const notes = comp.notes ? esc(comp.notes) : dashCell();
      return [
        '<span class="mono">' + esc(comp.id || "") + "</span>",
        "<strong>" + esc(comp.name || "") + "</strong>",
        parents,
        badge(comp.disposition || ""),
        lwr,
        sourceLinks(comp.sourceIds),
        notes
      ];
    });
    view.innerHTML = `
      <a class="back-link" href="#/overview">${esc(t("back.overview"))}</a>
      ${sectionHead({ eyebrow: t("components.eyebrow"), title: t("components.title"), lead: t("components.lead") })}
      ${components.length ? dataTable(
        [t("table.components.id"), t("table.components.name"), t("table.components.parents"), t("table.components.disposition"), t("table.components.lwr"), t("table.components.sources"), t("table.components.notes")],
        rows
      ) : emptyState({ message: t("components.empty") })}`;
  }

  function renderDataPoints() {
    const rows = dataPoints.map((dp) => {
      const name = "<strong>" + esc(dp.name || "") + '</strong><br><span class="mono small">' + esc(dp.id || "") + "</span>" + (dp.kind ? " " + badge(dp.kind) : "");
      const source = esc(dp.sourceSystem || "") || dashCell();
      const value = dataPointValue(dp);
      const status = dp.apiStatus ? badge(dp.apiStatus) + (dp.apiSourceId ? '<br><span class="small">' + sourceLinks([dp.apiSourceId]) + "</span>" : "") : badge(dp.kind || "");
      const states = (dp.shownInStateIds || []).length ? dp.shownInStateIds.map((s) => badge(s)).join(" ") : dashCell();
      const comps = (dp.componentIds || []).length ? dp.componentIds.map((cid) => chip(cid)).join(" ") : dashCell();
      const acs = (dp.acIds || []).length ? dp.acIds.map(acLink).join(" ") : dashCell();
      const notes = dp.notes ? esc(dp.notes) : dashCell();
      return [name, source, value, status, states, comps, acs, notes];
    });
    view.innerHTML = `
      <a class="back-link" href="#/overview">${esc(t("back.overview"))}</a>
      ${sectionHead({ eyebrow: t("dataPoints.eyebrow"), title: t("dataPoints.title"), lead: t("dataPoints.lead") })}
      ${dataPoints.length ? dataTable(
        [t("table.dataPoints.name"), t("table.dataPoints.source"), t("table.dataPoints.value"), t("table.dataPoints.status"), t("table.dataPoints.states"), t("table.dataPoints.components"), t("table.dataPoints.acs"), t("table.dataPoints.notes")],
        rows
      ) : emptyState({ message: t("dataPoints.empty") })}`;
  }

  function parseRoute() {
    const raw = (location.hash || "#/overview").replace(/^#\/?/, "");
    const hashParts = raw.split("#");
    const pathPart = hashParts[0] || "";
    const anchor = hashParts[1] || "";
    const qIndex = pathPart.indexOf("?");
    const pathOnly = qIndex >= 0 ? pathPart.slice(0, qIndex) : pathPart;
    const query = qIndex >= 0 ? pathPart.slice(qIndex + 1) : "";
    const parts = pathOnly.split("/");
    return { view: parts[0] || "overview", id: parts[1] ? decodeURIComponent(parts[1]) : "", params: new URLSearchParams(query), anchor: decodeURIComponent(anchor) };
  }

  function titleFor(r) {
    if (r.view === "screens") return r.id ? (screens[r.id] ? screens[r.id].id + " — " + screens[r.id].title : t("screen.eyebrow", { id: r.id })) : t("nav.screens");
    if (r.view === "screen-states") return t("nav.screenStates");
    if (r.view === "components") return t("nav.components");
    if (r.view === "data-points") return t("nav.dataPoints");
    if (r.view === "stages") return r.id && stages[r.id] ? stages[r.id].name : t("nav.stages");
    if (r.view === "journeys") return r.id && journeyById[r.id] ? journeyById[r.id].id + " — " + journeyById[r.id].name : t("nav.journeys");
    if (r.view === "stories") return r.id && stories[r.id] ? stories[r.id].id + " — " + stories[r.id].title : t("nav.stories");
    if (r.view === "kpis") return r.id && kpisById[r.id] ? kpisById[r.id].id + " — " + kpisById[r.id].name : t("nav.kpis");
    if (r.view === "personas") return r.id && personas[r.id] ? personas[r.id].id + " — " + personas[r.id].name : t("persona.eyebrow");
    if (r.view === "coverage") return t("nav.coverage");
    if (r.view === "sources") return t("nav.sources");
    return t("nav.overview");
  }

  function render() {
    const r = parseRoute();
    document.querySelectorAll(".tabs a").forEach((a) => {
      if (a.getAttribute("data-nav") === r.view) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    const tabStrip = document.querySelector(".tabs");
    const activeTab = tabStrip ? tabStrip.querySelector('a[aria-current="page"]') : null;
    if (tabStrip && activeTab && tabStrip.scrollWidth > tabStrip.clientWidth) {
      tabStrip.scrollLeft = Math.max(0, Math.min(activeTab.offsetLeft - (tabStrip.clientWidth - activeTab.offsetWidth) / 2, tabStrip.scrollWidth - tabStrip.clientWidth));
    }
    if (r.view === "stages") renderStages(r.id, r.anchor);
    else if (r.view === "screens") renderScreens(r.id);
    else if (r.view === "screen-states") renderScreenStates();
    else if (r.view === "components") renderComponents();
    else if (r.view === "data-points") renderDataPoints();
    else if (r.view === "journeys") renderJourneys(r.id, r.anchor);
    else if (r.view === "kpis") renderKpis(r.id);
    else if (r.view === "personas") renderPersona(r.id);
    else if (r.view === "stories") renderStories(r.id, r.params, r.anchor);
    else if (r.view === "coverage") renderCoverage();
    else if (r.view === "sources") renderSources();
    else renderOverview();
    closeMenu();
    document.title = titleFor(r) + " · " + t("site.titleShort");
    const heading = view.querySelector("h1, h2");
    if (heading) { heading.setAttribute("tabindex", "-1"); heading.focus({ preventScroll: true }); }
    const target = r.anchor ? document.getElementById(r.anchor) : null;
    if (target) target.scrollIntoView({ block: "start" }); else window.scrollTo(0, 0);
  }

  function closeMenu() {
    exportMenu.hidden = true;
    exportBtn.setAttribute("aria-expanded", "false");
  }

  exportBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = exportMenu.hidden;
    exportMenu.hidden = !open;
    exportBtn.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("click", (e) => {
    if (!exportMenu.hidden && !exportMenu.contains(e.target) && e.target !== exportBtn) closeMenu();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!copyFallback.hidden) { e.preventDefault(); closeCopyFallback(); return; }
    if (!exportMenu.hidden) { closeMenu(); exportBtn.focus(); }
  });

  exportMenu.addEventListener("click", (e) => {
    const copyBtn = e.target.closest("[data-copy-link]");
    if (copyBtn) {
      e.preventDefault();
      closeMenu();
      const key = copyBtn.getAttribute("data-copy-link");
      const item = useLinks()[key];
      if (item) copyLink(item.href, t("copy.label.link", { label: item.label }));
      return;
    }
    if (e.target.closest("a")) closeMenu();
  });
  copyFallbackClose.addEventListener("click", closeCopyFallback);

  renderUseMenu();
  window.addEventListener("hashchange", render);
  render();
})();
