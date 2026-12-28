(function () {
  "use strict";

  const DATA = window.DELIVERY_GUIDE_DATA;
  const view = document.getElementById("view");
  const toast = document.getElementById("toast");
  const exportBtn = document.getElementById("exportBtn");
  const exportMenu = document.getElementById("exportMenu");
  const jsonDialog = document.getElementById("jsonDialog");
  const jsonView = document.getElementById("jsonView");
  const jsonClose = document.getElementById("jsonClose");

  if (!DATA) {
    view.innerHTML = '<div class="gap-banner">DeliveryGuide data failed to load.</div>';
    return;
  }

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

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function slug(value) {
    return String(value || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  function badge(text, cls) {
    return '<span class="badge ' + (cls ? esc(cls) : "") + '">' + esc(text) + "</span>";
  }

  function routeBadge(route) {
    return badge(route, "route-" + slug(route));
  }

  function sourceLinks(sourceIds) {
    if (!sourceIds || !sourceIds.length) return '<span class="muted">—</span>';
    return sourceIds.map((id) => {
      const source = sources[id];
      if (!source) return '<span class="muted">' + esc(id) + "</span>";
      return '<a class="source-link" href="' + esc(source.url) + '" target="_blank" rel="noopener">' + esc(source.title) + "</a>";
    }).join("<br>");
  }

  function decisionLink(id) {
    if (!id) return '<span class="muted">—</span>';
    const d = decisions[id];
    return d ? '<a href="#/sources">' + esc(id) + "</a> — " + esc(d.statement) : esc(id);
  }

  function acsFor(storyId) {
    return acs.filter((a) => a.storyId === storyId);
  }

  function gherkinForAc(ac) {
    const tags = "@" + ac.id + (ac.tags && ac.tags.length ? " " + ac.tags.join(" ") : "");
    const lines = [tags, "Scenario: " + ac.scenario];
    ac.given.forEach((s, i) => lines.push((i === 0 ? "  Given " : "  And ") + s));
    ac.when.forEach((s, i) => lines.push((i === 0 ? "  When " : "  And ") + s));
    ac.then.forEach((s, i) => lines.push((i === 0 ? "  Then " : "  And ") + s));
    lines.push("  # Evidence: " + ac.evidence + "  Verification: " + ac.verificationStatus);
    return lines.join("\n");
  }

  function gherkinForStory(story) {
    const list = acsFor(story.id);
    return ["Feature: " + story.title, ""].concat(list.map(gherkinForAc)).join("\n\n");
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
    const done = () => showToast(label + " copied.");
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
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); done(); } catch (e) { showToast("Copy failed."); }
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
    showToast("Downloaded " + filename);
  }

  // Minimal store-only ZIP writer for the CSV bundle (no dependencies).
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

  function renderOverview() {
    const c = DATA.meta.counts;
    const gapCount = c.gapCount || 0;
    const coverageText = gapCount ? "Gaps present — not complete" : (c.coveredCapabilities + "/" + c.inScopeCapabilities + " in-scope capabilities mapped to stories");
    view.innerHTML = `
      <section class="hero">
        <div>
          <div class="eyebrow">Reusable reference · worked example</div>
          <h1>B2B Commerce Delivery Guide</h1>
          <p>ABC Med is a fictional medical-device provider used as a worked example for a reusable industry reference. This thin slice covers the <strong>Cart &amp; checkout</strong> stage with Salesforce-grounded capabilities, three bounded user stories and valid Gherkin acceptance criteria.</p>
        </div>
        <div class="hero-note"><strong>Read this correctly</strong>All rows are DRAFT candidates with verification NOT RUN — adapt them; do not treat them as accepted policy.</div>
      </section>
      <div class="stats">
        <div class="stat"><div class="num">${c.stages}</div><div class="label">Stage</div></div>
        <div class="stat"><div class="num">${c.capabilities}</div><div class="label">Capabilities</div></div>
        <div class="stat"><div class="num">${c.stories}</div><div class="label">Stories</div></div>
        <div class="stat"><div class="num">${c.acceptanceCriteria}</div><div class="label">Acceptance criteria</div></div>
        <div class="stat"><div class="num">${c.screens || 0}</div><div class="label">Screens</div></div>
        <div class="stat"><div class="num">${c.dataEntities || 0}</div><div class="label">Data entities</div></div>
        <div class="stat"><div class="num">${c.sources}</div><div class="label">Sources</div></div>
        <div class="stat"><div class="num">${gapCount}</div><div class="label">Coverage gaps</div></div>
      </div>
      <div class="${gapCount ? "gap-banner" : "ok-banner"}"><strong>Coverage:</strong> ${esc(coverageText)}. Scenario, process flow, success-factor and KPI views are deferred to v2; this is the first v1 thin slice.</div>
      <div class="section-head"><div><div class="eyebrow">Journey spine</div><h2>Stages</h2></div><p>Each stage collects its capabilities and stories. Open a stage to see the linked slice.</p></div>
      <div class="card-grid">
        ${DATA.stages.map((stage) => `
          <a class="card stage-card" href="#/stages/${esc(stage.id)}">
            <div class="eyebrow">${esc(stage.id)}</div>
            <h3>${esc(stage.name)}</h3>
            <p>${esc(stage.narrative)}</p>
            <div class="stage-meta">${badge(stage.capabilityIds.length + " capabilities")}${badge(stage.storyIds.length + " stories")}</div>
          </a>`).join("")}
      </div>
      <div class="section-head"><div><div class="eyebrow">Bounded slice</div><h2>Stories</h2></div><p>Every story carries a requirement source and at least one positive and one negative, failure or permission acceptance criterion.</p></div>
      <div class="card-grid">
        ${DATA.stories.map((story) => `
          <a class="card story-card" href="#/stories/${esc(story.id)}">
            <div class="eyebrow">${esc(story.id)}</div>
            <div class="story-title">${esc(story.title)}</div>
            <p class="story-goal">${esc(story.userStory)}</p>
            <div class="story-meta">${routeBadge(story.route)}${badge(acsFor(story.id).length + " ACs")}${badge(story.status)}</div>
          </a>`).join("")}
      </div>
    `;
  }

  function renderStages(id) {
    if (!id) {
      view.innerHTML = `
        <a class="back-link" href="#/overview">← Overview</a>
        <div class="section-head"><div><div class="eyebrow">Journey spine</div><h2>Stages</h2></div><p>One stage is populated in this first thin slice.</p></div>
        <div class="card-grid">${DATA.stages.map((stage) => `
          <a class="card stage-card" href="#/stages/${esc(stage.id)}">
            <div class="eyebrow">${esc(stage.id)}</div><h3>${esc(stage.name)}</h3><p>${esc(stage.narrative)}</p>
            <div class="stage-meta">${badge(stage.capabilityIds.length + " capabilities")}${badge(stage.storyIds.length + " stories")}${stage.screenIds && stage.screenIds.length ? badge(stage.screenIds.length + " screens") : ""}${stage.dataEntityIds && stage.dataEntityIds.length ? badge(stage.dataEntityIds.length + " data entities") : ""}</div>
          </a>`).join("")}</div>`;
      return;
    }
    const stage = stages[id];
    if (!stage) { view.innerHTML = '<div class="gap-banner">Stage not found: ' + esc(id) + '</div>'; return; }
    const stageCaps = stage.capabilityIds.map((cid) => capabilities[cid]).filter(Boolean);
    const stageStories = stage.storyIds.map((sid) => stories[sid]).filter(Boolean);
    const stageScreens = (stage.screenIds || []).map((sid) => screens[sid]).filter(Boolean);
    const stageEntities = (stage.dataEntityIds || []).map((eid) => dataEntities[eid]).filter(Boolean);
    view.innerHTML = `
      <a class="back-link" href="#/stages">← All stages</a>
      <div class="story-detail-head"><div class="eyebrow">Stage · ${esc(stage.id)}</div><h1>${esc(stage.name)}</h1><p class="muted">${esc(stage.narrative)}</p>
        <div class="story-meta">${stage.primaryPersonaIds.map((pid) => badge(personas[pid] ? personas[pid].name : pid)).join("")}</div></div>
      <div class="detail-section"><h2>Capabilities</h2>
        <div class="card-grid">${stageCaps.map((cap) => `
          <article class="card" id="cap-${esc(cap.id)}">
            <div class="eyebrow">${esc(cap.id)} · ${esc(cap.disposition)}</div>
            <h3>${esc(cap.name)}</h3>
            <div class="story-meta">${routeBadge(cap.route)}${badge(cap.evidenceStatus)}${badge(cap.verificationStatus)}</div>
            <p>${esc(cap.whatItDoes)}</p>
            <details class="small"><summary>Prerequisites &amp; limits</summary><p><strong>Prerequisites:</strong> ${esc(cap.prerequisites)}</p><p><strong>Limits:</strong> ${esc(cap.limits)}</p><p><strong>Related objects:</strong> ${esc(cap.relatedObjects.join("; "))}</p></details>
            <p class="small"><strong>Stories:</strong> ${cap.storyIds.map((sid) => `<a class="chip" href="#/stories/${esc(sid)}">${esc(sid)}</a>`).join(" ")}</p>
            <p class="small"><strong>Sources:</strong> ${sourceLinks(cap.sourceIds)}</p>
          </article>`).join("")}</div></div>
      ${stageScreens.length ? `<div class="detail-section"><h2>Screens (external storefront)</h2>
        <p class="muted small">External LWR storefront screens only; internal Salesforce pages are out of scope.</p>
        <div class="table-wrap"><table><thead><tr><th>ID</th><th>Screen / route</th><th>Purpose</th><th>Key states</th><th>Capabilities</th><th>Data entities</th><th>Sources</th></tr></thead><tbody>
          ${stageScreens.map((scr) => `<tr>
            <td class="mono">${esc(scr.id)}</td>
            <td><strong>${esc(scr.title)}</strong><br><span class="muted mono">${esc(scr.route)}</span></td>
            <td>${esc(scr.purpose)}</td>
            <td>${(scr.keyStates || []).map((s) => badge(s)).join(" ")}</td>
            <td>${(scr.relatedCapabilityIds || []).map((cid) => `<span class="chip">${esc(cid)}</span>`).join(" ")}</td>
            <td>${(scr.dataEntityIds || []).map((eid) => `<span class="chip" title="${esc(dataEntities[eid] ? dataEntities[eid].name : eid)}">${esc(eid)}</span>`).join(" ")}</td>
            <td>${sourceLinks(scr.sourceIds)}</td>
          </tr>`).join("")}
        </tbody></table></div></div>` : ""}
      ${stageEntities.length ? `<div class="detail-section"><h2>Data entities</h2>
        <div class="table-wrap"><table><thead><tr><th>ID</th><th>Object / API</th><th>Role / class</th><th>Meaning</th><th>Example / notes</th><th>Source</th></tr></thead><tbody>
          ${stageEntities.map((ent) => `<tr>
            <td class="mono">${esc(ent.id)}</td>
            <td><strong>${esc(ent.name)}</strong><br><span class="muted mono">${esc(ent.apiName)}</span>${ent.subcategory ? `<br><span class="muted small">${esc(ent.subcategory)}</span>` : ""}</td>
            <td>${badge(ent.role)}<br><span class="muted small">${esc(ent.classification)}</span></td>
            <td>${esc(ent.meaning)}</td>
            <td>${esc(ent.example)}${ent.notes ? `<br><span class="muted small">${esc(ent.notes)}</span>` : ""}</td>
            <td>${ent.sourceUrl ? `<a class="source-link" href="${esc(ent.sourceUrl)}" target="_blank" rel="noopener">Object reference</a><br>` : ""}${sourceLinks(ent.sourceIds)}</td>
          </tr>`).join("")}
        </tbody></table></div></div>` : ""}
      <div class="detail-section"><h2>Stories in this stage</h2>
        <div class="card-grid">${stageStories.map((story) => `
          <a class="card story-card" href="#/stories/${esc(story.id)}">
            <div class="eyebrow">${esc(story.id)}</div>
            <div class="story-title">${esc(story.title)}</div>
            <p class="story-goal">${esc(story.userStory)}</p>
            <div class="story-meta">${routeBadge(story.route)}${badge(acsFor(story.id).length + " ACs")}${badge(story.status)}</div>
          </a>`).join("")}</div></div>`;
  }

  function storyCard(story) {
    const capNames = story.capabilityIds.map((cid) => capabilities[cid] ? capabilities[cid].name : cid).join(", ");
    return `<a class="card story-card" href="#/stories/${esc(story.id)}" data-search="${esc((story.id + " " + story.title + " " + story.userStory + " " + story.scope + " " + capNames).toLowerCase())}">
      <div class="eyebrow">${esc(story.id)}</div>
      <div class="story-title">${esc(story.title)}</div>
      <p class="story-goal">${esc(story.userStory)}</p>
      <div class="story-meta">${routeBadge(story.route)}${badge(acsFor(story.id).length + " ACs")}${badge(story.status)}${story.capabilityIds.map((cid) => '<span class="chip">' + esc(cid) + "</span>").join("")}</div>
    </a>`;
  }

  function renderStories(id) {
    if (!id) {
      view.innerHTML = `
        <a class="back-link" href="#/overview">← Overview</a>
        <div class="section-head"><div><div class="eyebrow">Bounded story slices</div><h2>Stories</h2></div><p>All stories are DRAFT candidates with requirement sources and Gherkin acceptance criteria.</p></div>
        <div class="story-list-tools"><label class="search"><span class="muted">Search</span><input id="storySearch" type="search" placeholder="Search story, actor, capability..." aria-label="Search stories"></label><span id="storyCount" class="muted small">${DATA.stories.length} stories</span></div>
        <div id="storyCards" class="card-grid">${DATA.stories.map(storyCard).join("")}</div>`;
      const input = document.getElementById("storySearch");
      const cards = document.getElementById("storyCards");
      const count = document.getElementById("storyCount");
      input.addEventListener("input", () => {
        const q = input.value.trim().toLowerCase();
        let visible = 0;
        Array.from(cards.children).forEach((card) => {
          const match = !q || (card.getAttribute("data-search") || "").includes(q);
          card.style.display = match ? "" : "none";
          if (match) visible++;
        });
        count.textContent = visible + " of " + DATA.stories.length + " stories";
      });
      return;
    }
    const story = stories[id];
    if (!story) { view.innerHTML = '<div class="gap-banner">Story not found: ' + esc(id) + '</div>'; return; }
    const acs = acsFor(story.id);
    const persona = personas[story.personaId];
    const stage = stages[story.stageId];
    view.innerHTML = `
      <a class="back-link" href="#/stories">← All stories</a>
      <div class="story-detail-head">
        <div class="eyebrow">${esc(story.id)} · DRAFT</div>
        <h1>${esc(story.title)}</h1>
        <p class="muted">${esc(story.userStory)}</p>
        <div class="story-meta">${routeBadge(story.route)}${badge(story.evidenceStatus)}${badge(story.verificationStatus)}</div>
        <div class="story-actions"><button class="btn" type="button" data-copy-gherkin="${esc(story.id)}">Copy Gherkin</button><button class="btn" type="button" data-copy-markdown="${esc(story.id)}">Copy Markdown</button></div>
      </div>
      <div class="detail-grid">
        <div>
          <div class="detail-section"><h2>User story</h2><p>${esc(story.userStory)}</p></div>
          <div class="detail-section"><h2>Scope</h2><p>${esc(story.scope)}</p><h3>Out of scope</h3><p>${esc(story.outOfScope)}</p></div>
          <div class="detail-section"><h2>Acceptance criteria</h2>
            ${acs.map((ac) => `
              <article class="ac-card" id="${esc(ac.id)}">
                <div class="ac-head"><strong>${esc(ac.id)}</strong><span class="badge">${esc(ac.type)}</span>${(ac.tags || []).map((t) => '<span class="muted small">' + esc(t) + "</span>").join("")}<span class="muted small">· ${esc(ac.verificationStatus)}</span></div>
                <div class="ac-body"><h4>Scenario: ${esc(ac.scenario)}</h4><pre class="gherkin">${esc(gherkinForAc(ac))}</pre></div>
              </article>`).join("")}
          </div>
        </div>
        <aside>
          <div class="card detail-section"><h2 style="font-size:22px">Traceability</h2>
            <dl class="kv">
              <dt>Stage</dt><dd><a href="#/stages/${esc(story.stageId)}">${esc(stage ? stage.name : story.stageId)}</a></dd>
              <dt>Screens</dt><dd>${(story.screenIds || []).map((sid) => `<a class="chip" href="#/stages/${esc((screens[sid] || {}).primaryStageId || story.stageId)}">${esc(sid)}</a>`).join(" ") || '—'}</dd>
              <dt>Persona</dt><dd>${esc(persona ? persona.name : story.personaId)}</dd>
              <dt>Capabilities</dt><dd>${story.capabilityIds.map((cid) => `<a class="chip" href="#/stages/${esc(story.stageId)}">${esc(cid)}</a>`).join(" ")}</dd>
              <dt>Requirement source</dt><dd>${decisionLink(story.requirementSource)}</dd>
              <dt>Applicability</dt><dd>${esc(story.applicability)}</dd>
              <dt>Docs</dt><dd>${sourceLinks(story.docRefs)}</dd>
              <dt>Evidence</dt><dd>${esc(story.evidenceStatus)}</dd>
              <dt>Verification</dt><dd>${esc(story.verificationStatus)}</dd>
            </dl>
          </div>
        </aside>
      </div>`;
    view.querySelectorAll("[data-copy-gherkin]").forEach((btn) => btn.addEventListener("click", () => copyText(gherkinForStory(story), "Gherkin for " + story.id)));
    view.querySelectorAll("[data-copy-markdown]").forEach((btn) => btn.addEventListener("click", () => copyText(storyMarkdown(story), "Markdown for " + story.id)));
  }

  function renderCoverage() {
    const c = DATA.meta.counts;
    const gapCount = c.gapCount || 0;
    const percent = c.inScopeCapabilities ? Math.round((c.coveredCapabilities / c.inScopeCapabilities) * 100) : 0;
    view.innerHTML = `
      <a class="back-link" href="#/overview">← Overview</a>
      <div class="section-head"><div><div class="eyebrow">Generated from child-side links</div><h2>Coverage</h2></div><p>Coverage is computed by the exporter. It never reports complete while a gap remains.</p></div>
      ${gapCount ? `<div class="gap-banner"><strong>Gaps present — not complete.</strong> ${gapCount} capability gap(s) require attention before coverage can be considered complete.</div>` : `<div class="ok-banner"><strong>No capability gaps in this slice.</strong> ${c.coveredCapabilities} of ${c.inScopeCapabilities} in-scope capabilities are mapped to at least one story; this is a coverage check, not org verification or acceptance.</div>`}
      <div class="stats">
        <div class="stat"><div class="num">${c.coveredCapabilities}/${c.inScopeCapabilities}</div><div class="label">In-scope covered</div></div>
        <div class="stat"><div class="num">${gapCount ? "—" : percent + "%"}</div><div class="label">Coverage status</div></div>
        <div class="stat"><div class="num">${c.stories}</div><div class="label">Stories</div></div>
        <div class="stat"><div class="num">${c.acceptanceCriteria}</div><div class="label">ACs</div></div>
      </div>
      <div class="table-wrap"><table><thead><tr><th>Capability</th><th>Disposition</th><th>Stories</th><th>Decision / reason</th><th>Gap</th></tr></thead><tbody>
        ${DATA.coverage.map((row) => `<tr>
          <td><strong>${esc(row.capabilityId)}</strong><br><span class="muted">${esc(row.name)}</span></td>
          <td>${esc(row.disposition)}</td>
          <td>${row.storyIds.map((sid) => `<a class="chip" href="#/stories/${esc(sid)}">${esc(sid)}</a>`).join(" ")}</td>
          <td>${esc(row.decisionId || row.reason || "—")}</td>
          <td>${row.gapFlag ? badge("Gap", "status-gap") + "<br><span class=\"muted small\">" + esc((row.gapReasons || []).join("; ")) + "</span>" : badge("None", "status-ok")}</td>
        </tr>`).join("")}
      </tbody></table></div>`;
  }

  function renderSources() {
    view.innerHTML = `
      <a class="back-link" href="#/overview">← Overview</a>
      <div class="section-head"><div><div class="eyebrow">Official documentation as capability harness</div><h2>Sources</h2></div><p>Salesforce docs describe candidate functionality, not target-org verification or ABC Med requirements authority.</p></div>
      <div class="table-wrap"><table><thead><tr><th>ID</th><th>Source</th><th>Version / checked</th><th>Supports</th><th>Limits</th><th>Tier / status</th></tr></thead><tbody>
        ${DATA.sources.map((s) => `<tr>
          <td class="mono">${esc(s.id)}</td>
          <td><a class="source-link" href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a><br><span class="muted small">${esc(s.category || "")}</span></td>
          <td>${esc(s.versionOrState)}<br><span class="muted">Checked ${esc(s.lastChecked)}</span></td>
          <td>${esc(s.supports)}<br><span class="muted small">Use: ${esc((s.useFor || []).join(", "))}<br>Topics: ${esc((s.topics || []).join(", "))}</span></td>
          <td>${esc(s.limits)}</td>
          <td>${esc(s.authorityTier)}<br><span class="muted">${esc(s.status)}</span></td>
        </tr>`).join("")}
      </tbody></table></div>
      <div class="section-head"><div><div class="eyebrow">Owner decisions</div><h2>Decisions</h2></div><p>Requirement sources for the fictional worked example.</p></div>
      <div class="table-wrap"><table><thead><tr><th>ID</th><th>Statement</th><th>Owner</th><th>Date</th><th>Status</th><th>Authority</th></tr></thead><tbody>
        ${DATA.decisions.map((d) => `<tr><td class="mono">${esc(d.id)}</td><td>${esc(d.statement)}</td><td>${esc(d.owner)}</td><td>${esc(d.date)}</td><td>${esc(d.status)}</td><td>${esc(d.authority)}</td></tr>`).join("")}
      </tbody></table></div>`;
  }

  function parseRoute() {
    const raw = (location.hash || "#/overview").replace(/^#\/?/, "");
    const parts = raw.split("/");
    return { view: parts[0] || "overview", id: parts[1] ? decodeURIComponent(parts[1]) : "" };
  }

  function render() {
    const r = parseRoute();
    document.querySelectorAll(".tabs a").forEach((a) => {
      const isActive = a.getAttribute("data-nav") === (r.view === "stages" && r.id ? "stages" : r.view === "stories" && r.id ? "stories" : r.view);
      if (isActive) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    if (r.view === "stages") renderStages(r.id);
    else if (r.view === "stories") renderStories(r.id);
    else if (r.view === "coverage") renderCoverage();
    else if (r.view === "sources") renderSources();
    else renderOverview();
    closeMenu();
    window.scrollTo(0, 0);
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
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });

  exportMenu.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-export]");
    if (!btn) return;
    const action = btn.getAttribute("data-export");
    closeMenu();
    if (action === "copy-json") copyText(JSON.stringify(DATA, null, 2), "JSON");
    else if (action === "view-json") { jsonView.textContent = JSON.stringify(DATA, null, 2); if (jsonDialog.showModal) jsonDialog.showModal(); else jsonDialog.setAttribute("open", ""); }
    else if (action === "download-json") download("delivery-guide-data.json", "application/json", JSON.stringify(DATA, null, 2) + "\n");
    else if (action === "download-md") download("delivery-guide.md", "text/markdown", buildMarkdown());
    else if (action === "download-csv") download("delivery-guide-stories.csv", "text/csv", buildStoriesCsv());
    else if (action === "download-bundle") download("delivery-guide-csv-bundle.zip", "application/zip", new Blob([zipStore(DATA.sourceFiles || {})], { type: "application/zip" }));
  });
  jsonClose.addEventListener("click", () => { if (jsonDialog.close) jsonDialog.close(); else jsonDialog.removeAttribute("open"); });
  jsonDialog.addEventListener("click", (e) => { if (e.target === jsonDialog) { if (jsonDialog.close) jsonDialog.close(); else jsonDialog.removeAttribute("open"); } });

  document.getElementById("footerVersion").textContent = DATA.meta.version;
  window.addEventListener("hashchange", render);
  render();
})();
