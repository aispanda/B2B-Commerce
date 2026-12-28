(function () {
  "use strict";

  const DATA = window.DELIVERY_GUIDE_DATA;
  const UIC = window.UIC;
  const UI = (DATA && DATA.ui) || {};
  const view = document.getElementById("view");
  const toast = document.getElementById("toast");
  const exportBtn = document.getElementById("exportBtn");
  const exportMenu = document.getElementById("exportMenu");
  const jsonDialog = document.getElementById("jsonDialog");
  const jsonView = document.getElementById("jsonView");
  const jsonClose = document.getElementById("jsonClose");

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

  const { esc, badge, routeBadge, chip, card, statTile, sectionHead, kv, acCard, journeyStep, emptyState, banner, button } = UIC;

  const byId = (arr) => Object.fromEntries(arr.map((x) => [x.id, x]));
  const stages = byId(DATA.stages);
  const personas = byId(DATA.personas);
  const capabilities = byId(DATA.capabilities);
  const stories = byId(DATA.stories);
  const screens = byId(DATA.screens || []);
  const dataEntities = byId(DATA.dataEntities || []);
  const sources = byId(DATA.sources);
  const decisions = byId(DATA.decisions);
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

  function sourceLinks(sourceIds) {
    if (!sourceIds || !sourceIds.length) return '<span class="muted">' + esc(t("sources.unknown")) + "</span>";
    return sourceIds.map((id) => {
      const source = sources[id];
      if (!source) return '<span class="muted">' + esc(id) + "</span>";
      return '<a class="source-link" href="' + esc(source.url) + '" target="_blank" rel="noopener">' + esc(source.title) + "</a>";
    }).join("<br>");
  }

  function decisionLink(id) {
    if (!id) return '<span class="muted">' + esc(t("trace.dash")) + "</span>";
    const d = decisions[id];
    return d ? '<a href="#/sources">' + esc(id) + "</a> " + esc(t("trace.dash")) + " " + esc(d.statement) : esc(id);
  }

  function gherkinForAc(ac) {
    const tags = ["@" + ac.id].concat((ac.tags || []).filter((tag) => tag !== "@" + ac.id)).join(" ");
    const lines = [tags, "Scenario: " + ac.scenario];
    ac.given.forEach((s, i) => lines.push((i === 0 ? "  Given " : "  And ") + s));
    ac.when.forEach((s, i) => lines.push((i === 0 ? "  When " : "  And ") + s));
    ac.then.forEach((s, i) => lines.push((i === 0 ? "  Then " : "  And ") + s));
    lines.push("  # " + t("ac.evidence") + " " + ac.evidence + "  " + t("ac.verification") + " " + ac.verificationStatus);
    return lines.join("\n");
  }

  function gherkinForStory(story) {
    const list = acsFor(story.id);
    return ["Feature: " + story.title, ""].concat(list.map(gherkinForAc)).join("\n\n");
  }

  function journeyGherkin(journey) {
    const steps = stepsByJourney[journey.id] || [];
    const lines = [t("journeys.gherkinFeature", { id: journey.id, name: journey.name }), ""];
    steps.forEach((step) => {
      const ac = acMap[step.acId];
      if (!ac) return;
      lines.push("  " + t("journeys.gherkinContext", { id: journey.id, stepNo: step.stepNo, storyId: step.storyId, acId: step.acId }));
      lines.push("  " + t("journeys.gherkinScenario", { stepNo: step.stepNo, scenario: ac.scenario }));
      ac.given.forEach((s, i) => lines.push((i === 0 ? "    Given " : "    And ") + s));
      ac.when.forEach((s, i) => lines.push((i === 0 ? "    When " : "    And ") + s));
      ac.then.forEach((s, i) => lines.push((i === 0 ? "    Then " : "    And ") + s));
      lines.push("");
    });
    return lines.join("\n").trim() + "\n";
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
      "- Counts: " + c.stages + " stages, " + c.capabilities + " capabilities, " + c.stories + " stories, " + c.acceptanceCriteria + " acceptance criteria, " + c.sources + " sources",
      "- Fictional illustrative example — synthetic data; not a real company, not approved requirements, not org-verified.",
      "",
      "## Stages",
      ""
    ];
    DATA.stages.forEach((stage) => {
      lines.push("### " + stage.id + " — " + stage.name);
      lines.push(stage.narrative, "");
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

  function csvEscape(value) {
    const s = String(value == null ? "" : value);
    return '"' + s.replace(/"/g, '""') + '"';
  }

  function buildStoriesCsv() {
    const headers = ["storyId","title","stageId","capabilityIds","screenIds","personaId","userStory","scope","outOfScope","route","requirementSource","applicability","docRefs","evidenceStatus","verificationStatus","status","acId","acType","acTags","acSourceIds","scenario","given","when","then","evidence","acVerificationStatus"];
    const rows = [headers.map(csvEscape).join(",")];
    DATA.stories.forEach((story) => {
      acsFor(story.id).forEach((ac) => {
        rows.push([
          story.id, story.title, story.stageId, story.capabilityIds.join(";"), (story.screenIds || []).join(";"), story.personaId,
          story.userStory, story.scope, story.outOfScope, story.route, story.requirementSource,
          story.applicability, story.docRefs.join(";"), story.evidenceStatus,
          story.verificationStatus, story.status, ac.id, ac.type, ac.tags.join(" "), (ac.sourceIds || []).join(";"), ac.scenario,
          ac.given.join(" | "), ac.when.join(" | "), ac.then.join(" | "), ac.evidence, ac.verificationStatus
        ].map(csvEscape).join(","));
      });
    });
    return rows.join("\n") + "\n";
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

  function download(filename, mime, content) {
    const blob = content instanceof Blob ? content : new Blob([content], { type: mime });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    showToast(t("toast.downloaded", { filename: filename }));
  }

  function crc32(bytes) {
    let crc = 0xFFFFFFFF;
    for (let i = 0; i < bytes.length; i++) {
      crc ^= bytes[i];
      for (let j = 0; j < 8; j++) crc = (crc >>> 1) ^ (0xEDB88320 & -(crc & 1));
    }
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }
  function u16(v) { return [v & 255, (v >>> 8) & 255]; }
  function u32(v) { return [v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255]; }
  function zipStore(files) {
    const enc = new TextEncoder();
    const chunks = [], central = [];
    let offset = 0;
    const now = new Date();
    const time = ((now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1)) & 0xFFFF;
    const date = (((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate()) & 0xFFFF;
    Object.keys(files).forEach((name) => {
      const nameBytes = enc.encode(name);
      const data = enc.encode(files[name]);
      const crc = crc32(data);
      const local = [].concat(u32(0x04034b50), u16(20), u16(0), u16(0), u16(time), u16(date), u32(crc), u32(data.length), u32(data.length), u16(nameBytes.length), u16(0));
      chunks.push(new Uint8Array(local), nameBytes, data);
      const centralHeader = [].concat(u32(0x02014b50), u16(20), u16(20), u16(0), u16(0), u16(time), u16(date), u32(crc), u32(data.length), u32(data.length), u16(nameBytes.length), u16(0), u16(0), u16(0), u16(0), u32(0), u32(offset));
      central.push(new Uint8Array(centralHeader), nameBytes);
      offset += local.length + nameBytes.length + data.length;
    });
    const centralStart = offset;
    let centralSize = 0;
    central.forEach((part) => { centralSize += part.length; });
    const end = new Uint8Array([].concat(u32(0x06054b50), u16(0), u16(0), u16(Object.keys(files).length), u16(Object.keys(files).length), u32(centralSize), u32(centralStart), u16(0)));
    const total = centralStart + centralSize + end.length;
    const out = new Uint8Array(total);
    let pos = 0;
    chunks.concat(central, [end]).forEach((part) => { out.set(part, pos); pos += part.length; });
    return out;
  }

  async function downloadBundle() {
    const names = (DATA.meta && DATA.meta.sourceFileNames) || [];
    try {
      const files = {};
      await Promise.all(names.map(async (name) => {
        const res = await fetch("data/source/" + encodeURIComponent(name), { cache: "no-store" });
        if (!res.ok) throw new Error(name + " " + res.status);
        files[name] = await res.text();
      }));
      download(t("export.file.bundle"), "application/zip", new Blob([zipStore(files)], { type: "application/zip" }));
    } catch (err) {
      showToast(t("toast.bundleFailed", { name: err && err.message ? err.message : "" }));
    }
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
    const screensTable = stageScreens.length ? '<div class="detail-section"><h2>' + esc(t("stage.screens.title")) + '</h2><p class="muted small">' + esc(t("stage.screens.note")) + '</p><div class="table-wrap"><table><thead><tr>' +
      [t("table.screens.id"), t("table.screens.screen"), t("table.screens.purpose"), t("table.screens.states"), t("table.screens.capabilities"), t("table.screens.entities"), t("table.screens.sources")].map((h) => "<th>" + esc(h) + "</th>").join("") +
      "</tr></thead><tbody>" + stageScreens.map((scr) => "<tr><td class=\"mono\">" + esc(scr.id) + "</td><td><strong>" + esc(scr.title) + '</strong><br><span class="muted mono">' + esc(scr.route) + "</span></td><td>" + esc(scr.purpose) + "</td><td>" +
        (scr.keyStates || []).map((s) => badge(s)).join(" ") + "</td><td>" + (scr.relatedCapabilityIds || []).map((cid) => chip(cid)).join(" ") + "</td><td>" +
        (scr.dataEntityIds || []).map((eid) => chip(eid, null, dataEntities[eid] ? dataEntities[eid].name : eid)).join(" ") + "</td><td>" + sourceLinks(scr.sourceIds) + "</td></tr>").join("") +
      "</tbody></table></div></div>" : "";
    const entitiesTable = stageEntities.length ? '<div class="detail-section"><h2>' + esc(t("stage.entities.title")) + '</h2><div class="table-wrap"><table><thead><tr>' +
      [t("table.entities.id"), t("table.entities.object"), t("table.entities.role"), t("table.entities.meaning"), t("table.entities.example"), t("table.entities.source")].map((h) => "<th>" + esc(h) + "</th>").join("") +
      "</tr></thead><tbody>" + stageEntities.map((ent) => "<tr><td class=\"mono\">" + esc(ent.id) + "</td><td><strong>" + esc(ent.name) + '</strong><br><span class="muted mono">' + esc(ent.apiName) + "</span>" + (ent.subcategory ? '<br><span class="muted small">' + esc(ent.subcategory) + "</span>" : "") + "</td><td>" + badge(ent.role) + '<br><span class="muted small">' + esc(ent.classification) + "</span></td><td>" + esc(ent.meaning) + "</td><td>" + esc(ent.example) + (ent.notes ? '<br><span class="muted small">' + esc(ent.notes) + "</span>" : "") + "</td><td>" + (ent.sourceUrl ? '<a class="source-link" href="' + esc(ent.sourceUrl) + '" target="_blank" rel="noopener">' + esc(t("sources.entityReference")) + "</a><br>" : "") + sourceLinks(ent.sourceIds) + "</td></tr>").join("") +
      "</tbody></table></div></div>" : "";
    const journeyLinks = stageJourneys.length ? '<div class="link-row">' + stageJourneys.map((item) => chip(t("trace.journeyStep", { journeyId: item.journey.id, stepNo: item.steps.join(", ") }), "#/journeys/" + encodeURIComponent(item.journey.id), item.journey.name)).join(" ") + "</div>" : '<p class="muted">' + esc(t("stage.journeys.none")) + "</p>";
    view.innerHTML = `
      <a class="back-link" href="#/stages">${esc(t("back.stages"))}</a>
      <div class="story-detail-head"><div class="eyebrow">${esc(t("stage.eyebrow", { id: stage.id }))}</div><h1>${esc(stage.name)}</h1><p class="muted">${esc(stage.narrative)}</p>
        <div class="story-meta">${stage.primaryPersonaIds.map((pid) => badge(personas[pid] ? personas[pid].name : pid)).join("")}</div></div>
      <div class="detail-section"><h2>${esc(t("stage.capabilities.title"))}</h2><div class="card-grid">${capCards}</div></div>
      <div class="detail-section"><h2>${esc(t("stage.journeys.title"))}</h2>${journeyLinks}</div>
      ${screensTable}
      ${entitiesTable}
      <div class="detail-section"><h2>${esc(t("stage.stories.title"))}</h2><div class="card-grid">${stageStories.map(storyCard).join("")}</div></div>`;
  }

  function storyCard(story) {
    const capNames = story.capabilityIds.map((cid) => capabilities[cid] ? capabilities[cid].name : cid).join(", ");
    const journeyIds = journeysFor("storyId", story.id).map((x) => x.journey.id);
    const meta = routeBadge(story.route) +
      badge(UIC.plural("unit.acs", acsFor(story.id).length)) +
      badge(story.status, "badge-draft") +
      story.capabilityIds.map((cid) => chip(cid, null, capabilities[cid] ? capabilities[cid].name : cid)).join(" ");
    return card({
      href: "#/stories/" + encodeURIComponent(story.id),
      className: "story-card",
      eyebrow: story.id,
      title: story.title,
      titleTag: "div",
      titleClass: "story-title",
      text: story.userStory,
      textClass: "story-goal",
      meta: meta,
      attrs: {
        "data-search": (story.id + " " + story.title + " " + story.userStory + " " + story.scope + " " + capNames).toLowerCase(),
        "data-stage": story.stageId,
        "data-persona": story.personaId,
        "data-capabilities": story.capabilityIds.join(" "),
        "data-journeys": journeyIds.join(" ")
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
        q: params.get("q") || ""
      };
      const stageOpts = DATA.stages.map((s) => [s.id, s.name]);
      const personaOpts = DATA.personas.map((p) => [p.id, p.name]);
      const capOpts = DATA.capabilities.map((c) => [c.id, c.id + " — " + c.name]);
      const journeyOpts = journeys.map((j) => [j.id, j.id + " — " + j.name]);
      const legend = '<div class="legend"><span class="legend-title">' + esc(t("stories.legend.title")) + "</span>" +
        badge(t("stories.legend.route"), "badge-route") + badge(t("stories.legend.draft"), "badge-draft") + badge(t("stories.legend.notRun"), "badge-notrun") +
        badge(t("stories.legend.acPositive"), "badge-ac-positive") + badge(t("stories.legend.acNegative"), "badge-ac-negative") +
        badge(t("stories.legend.acBoundary"), "badge-ac-boundary") + badge(t("stories.legend.acFailure"), "badge-ac-failure") +
        badge(t("stories.legend.acPermission"), "badge-ac-permission") + "</div>";
      view.innerHTML = `
        <a class="back-link" href="#/overview">${esc(t("back.overview"))}</a>
        ${sectionHead({ eyebrow: t("stories.eyebrow"), title: t("stories.title"), lead: t("stories.lead") })}
        ${legend}
        <div class="story-list-tools"><label class="search"><span class="muted">${esc(t("stories.search.label"))}</span><input id="storySearch" type="search" placeholder="${esc(t("stories.search.placeholder"))}" aria-label="${esc(t("stories.search.label"))}" value="${esc(state.q)}"></label><span id="storyCount" class="muted small"></span></div>
        <div class="filters">${filterSelect("filterStage", t("stories.filter.stage"), t("stories.filter.allStages"), stageOpts, state.stage)}${filterSelect("filterPersona", t("stories.filter.persona"), t("stories.filter.allPersonas"), personaOpts, state.persona)}${filterSelect("filterCapability", t("stories.filter.capability"), t("stories.filter.allCapabilities"), capOpts, state.capability)}${filterSelect("filterJourney", t("stories.filter.journey"), t("stories.filter.allJourneys"), journeyOpts, state.journey)}</div>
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
        journey: document.getElementById("filterJourney")
      };
      function syncHash() {
        const p = new URLSearchParams();
        if (selects.stage.value) p.set("stage", selects.stage.value);
        if (selects.persona.value) p.set("persona", selects.persona.value);
        if (selects.capability.value) p.set("capability", selects.capability.value);
        if (selects.journey.value) p.set("journey", selects.journey.value);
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
        let visible = 0;
        cards.forEach((c) => {
          const match = (!q || (c.getAttribute("data-search") || "").includes(q)) &&
            (!stage || c.getAttribute("data-stage") === stage) &&
            (!persona || c.getAttribute("data-persona") === persona) &&
            (!capability || (" " + (c.getAttribute("data-capabilities") || "") + " ").includes(" " + capability + " ")) &&
            (!journey || (" " + (c.getAttribute("data-journeys") || "") + " ").includes(" " + journey + " "));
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
      { label: t("trace.persona"), value: persona ? persona.name : story.personaId },
      { label: t("trace.capabilities"), html: story.capabilityIds.map((cid) => chip(cid, "#/stages/" + esc((capabilities[cid] || {}).primaryStageId || story.stageId) + "#" + esc(cid))).join(" ") },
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
        <div class="story-meta">${routeBadge(story.route)}${badge(story.evidenceStatus)}${badge(story.verificationStatus, "badge-notrun")}</div>
        <div class="story-actions">${button({ label: t("story.copyGherkin"), attrs: { "data-copy-gherkin": story.id } })}${button({ label: t("story.copyMarkdown"), attrs: { "data-copy-markdown": story.id } })}</div>
      </div>
      <div class="detail-grid">
        <div>
          <div class="detail-section"><h2>${esc(t("story.scope"))}</h2><p>${esc(story.scope)}</p><h3>${esc(t("story.outOfScope"))}</h3><p>${esc(story.outOfScope)}</p></div>
          <div class="detail-section"><h2>${esc(t("story.acs"))}</h2>
            ${acs.map((ac) => acCard({ id: ac.id, type: ac.type, verification: ac.verificationStatus, scenario: ac.scenario, given: ac.given, when: ac.when, then: ac.then, gherkin: gherkinForAc(ac) })).join("")}
          </div>
        </div>
        <aside>
          ${card({ className: "detail-section trace-card", title: t("story.traceability"), titleTag: "h2", titleClass: "card-title", extra: kv(traceRows) })}
        </aside>
      </div>`;
    view.querySelectorAll("[data-copy-gherkin]").forEach((btn) => btn.addEventListener("click", () => copyText(gherkinForStory(story), t("copy.label.gherkin", { id: story.id }))));
    view.querySelectorAll("[data-copy-markdown]").forEach((btn) => btn.addEventListener("click", () => copyText(storyMarkdown(story), t("copy.label.markdown", { id: story.id }))));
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
        <div class="journey-meta">${badge(t("journeys.persona", { persona: persona ? persona.name : journey.personaId }))}${badge(UIC.plural("unit.steps", steps.length))}${badge(UIC.plural("unit.stories", (journey.storyIds || []).length))}</div>
        <div class="journey-actions">${button({ label: t("journeys.copyGherkin"), attrs: { "data-copy-journey": journey.id } })}<a class="journey-script" href="${esc(scriptUrl)}" target="_blank" rel="noopener">${esc(t("journeys.scriptLink", { file: scriptFile }))}</a></div>
      </div>
      <ol class="journey-steps">${stepHtml}</ol>`;
    const btn = view.querySelector("[data-copy-journey]");
    if (btn) btn.addEventListener("click", () => copyText(journeyGherkin(journey), t("copy.label.journeyGherkin", { id: journey.id })));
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
      <div class="table-wrap"><table><thead><tr>${[t("table.coverage.capability"), t("table.coverage.disposition"), t("table.coverage.stories"), t("table.coverage.decision"), t("table.coverage.gap")].map((h) => "<th>" + esc(h) + "</th>").join("")}</tr></thead><tbody>
        ${DATA.coverage.map((row) => `<tr>
          <td><strong>${esc(row.capabilityId)}</strong><br><span class="muted">${esc(row.name)}</span></td>
          <td>${esc(row.disposition)}</td>
          <td>${row.storyIds.map((sid) => chip(sid, "#/stories/" + encodeURIComponent(sid))).join(" ")}</td>
          <td>${esc(row.decisionId || row.reason || t("trace.dash"))}</td>
          <td>${row.gapFlag ? badge(t("coverage.gapYes"), "status-gap") + '<br><span class="muted small">' + esc((row.gapReasons || []).join("; ")) + "</span>" : badge(t("coverage.gapNo"), "status-ok")}</td>
        </tr>`).join("")}
      </tbody></table></div>`;
  }

  function renderSources() {
    view.innerHTML = `
      <a class="back-link" href="#/overview">${esc(t("back.overview"))}</a>
      ${sectionHead({ eyebrow: t("sources.eyebrow"), title: t("sources.title"), lead: t("sources.lead") })}
      <div class="table-wrap"><table><thead><tr>${[t("table.sources.id"), t("table.sources.source"), t("table.sources.version"), t("table.sources.supports"), t("table.sources.limits"), t("table.sources.tier")].map((h) => "<th>" + esc(h) + "</th>").join("")}</tr></thead><tbody>
        ${DATA.sources.map((s) => `<tr>
          <td class="mono">${esc(s.id)}</td>
          <td><a class="source-link" href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a><br><span class="muted small">${esc(s.category || "")}</span></td>
          <td>${esc(s.versionOrState)}<br><span class="muted">${esc(t("sources.checked", { date: s.lastChecked }))}</span></td>
          <td>${esc(s.supports)}<br><span class="muted small">${esc(t("sources.use", { use: (s.useFor || []).join(", ") }))}<br>${esc(t("sources.topics", { topics: (s.topics || []).join(", ") }))}</span></td>
          <td>${esc(s.limits)}</td>
          <td>${esc(s.authorityTier)}<br><span class="muted">${esc(s.status)}</span></td>
        </tr>`).join("")}
      </tbody></table></div>
      ${sectionHead({ eyebrow: t("sources.decisions.eyebrow"), title: t("sources.decisions.title"), lead: t("sources.decisions.lead") })}
      <div class="table-wrap"><table><thead><tr>${[t("table.decisions.id"), t("table.decisions.statement"), t("table.decisions.owner"), t("table.decisions.date"), t("table.decisions.status"), t("table.decisions.authority")].map((h) => "<th>" + esc(h) + "</th>").join("")}</tr></thead><tbody>
        ${DATA.decisions.map((d) => `<tr><td class="mono">${esc(d.id)}</td><td>${esc(d.statement)}</td><td>${esc(d.owner)}</td><td>${esc(d.date)}</td><td>${esc(d.status)}</td><td>${esc(d.authority)}</td></tr>`).join("")}
      </tbody></table></div>`;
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
    if (r.view === "stages") return r.id && stages[r.id] ? stages[r.id].name : t("nav.stages");
    if (r.view === "journeys") return r.id && journeyById[r.id] ? journeyById[r.id].id + " — " + journeyById[r.id].name : t("nav.journeys");
    if (r.view === "stories") return r.id && stories[r.id] ? stories[r.id].id + " — " + stories[r.id].title : t("nav.stories");
    if (r.view === "coverage") return t("nav.coverage");
    if (r.view === "sources") return t("nav.sources");
    return t("nav.overview");
  }

  function render() {
    const r = parseRoute();
    document.querySelectorAll(".tabs a").forEach((a) => {
      if (a.getAttribute("data-nav") === r.view) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    if (r.view === "stages") renderStages(r.id, r.anchor);
    else if (r.view === "journeys") renderJourneys(r.id, r.anchor);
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
    if (e.key === "Escape" && !exportMenu.hidden) { closeMenu(); exportBtn.focus(); }
  });

  exportMenu.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-export]");
    if (!btn) return;
    const action = btn.getAttribute("data-export");
    closeMenu();
    if (action === "copy-json") copyText(JSON.stringify(DATA, null, 2), t("copy.label.json"));
    else if (action === "view-json") { jsonView.textContent = JSON.stringify(DATA, null, 2); if (jsonDialog.showModal) jsonDialog.showModal(); else jsonDialog.setAttribute("open", ""); }
    else if (action === "download-json") download(t("export.file.json"), "application/json", JSON.stringify(DATA, null, 2) + "\n");
    else if (action === "download-md") download(t("export.file.md"), "text/markdown", buildMarkdown());
    else if (action === "download-csv") download(t("export.file.storiesCsv"), "text/csv", buildStoriesCsv());
    else if (action === "download-bundle") downloadBundle();
  });
  jsonClose.addEventListener("click", () => { if (jsonDialog.close) jsonDialog.close(); else jsonDialog.removeAttribute("open"); });
  jsonDialog.addEventListener("click", (e) => { if (e.target === jsonDialog) { if (jsonDialog.close) jsonDialog.close(); else jsonDialog.removeAttribute("open"); } });

  window.addEventListener("hashchange", render);
  render();
})();
