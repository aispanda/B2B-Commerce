(function () {
  "use strict";

  const DATA = window.DELIVERY_GUIDE_DATA || {};
  const UI = DATA.ui || {};

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function t(key, vars) {
    const s = UI[key];
    if (s == null) {
      if (window.console) console.warn("missing ui key", key);
      return key;
    }
    return s.replace(/\{(\w+)\}/g, (m, k) => (vars && k in vars ? vars[k] : m));
  }

  function plural(base, count) {
    return t(base + (count === 1 ? ".one" : ".other"), { count: count });
  }

  function attrsToString(attrs) {
    if (!attrs) return "";
    return Object.keys(attrs).filter((k) => attrs[k] != null && attrs[k] !== false).map((k) => " " + k + '="' + esc(attrs[k] === true ? "" : attrs[k]) + '"').join("");
  }

  function badge(text, cls) {
    return '<span class="badge ' + (cls ? esc(cls) : "") + '">' + esc(text) + "</span>";
  }

  function routeBadge(route) {
    return badge(route, "badge-route");
  }

  function statusLabel(status) {
    if (status === "DRAFT") return t("status.draft");
    if (status === "READY TO DESIGN") return t("status.readyToDesign");
    if (status === "READY TO BUILD") return t("status.readyToBuild");
    if (status === "BLOCKED") return t("status.blocked");
    if (status === "BUILT") return t("status.built");
    if (status === "TESTED") return t("status.tested");
    return status;
  }

  function statusClass(status) {
    if (status === "DRAFT") return "badge-status-draft";
    if (status === "READY TO DESIGN") return "badge-status-ready-to-design";
    if (status === "READY TO BUILD") return "badge-status-ready-to-build";
    if (status === "BLOCKED") return "badge-status-blocked";
    if (status === "BUILT") return "badge-status-built";
    if (status === "TESTED") return "badge-status-tested";
    return "badge-status-draft";
  }

  function statusBadge(status, text) {
    return badge(text == null ? statusLabel(status) : text, "badge-status " + statusClass(status));
  }

  function chip(label, href, title, cls) {
    const clsAttr = "chip" + (cls ? " " + cls : "");
    if (href) {
      return '<a class="' + esc(clsAttr) + '" href="' + esc(href) + '"' + (title ? ' title="' + esc(title) + '"' : "") + ">" + esc(label) + "</a>";
    }
    return '<span class="' + esc(clsAttr) + '"' + (title ? ' title="' + esc(title) + '"' : "") + ">" + esc(label) + "</span>";
  }

  function card(props) {
    const p = props || {};
    const anchorCard = Boolean(p.href) && !p.innerLinks;
    const tag = anchorCard ? "a" : "article";
    const attrs = Object.assign({ class: "card" + (p.className ? " " + p.className : "") }, p.attrs || {});
    if (anchorCard) attrs.href = p.href;
    if (p.id) attrs.id = p.id;
    const titleTag = p.titleTag || "h3";
    let html = "<" + tag + attrsToString(attrs) + ">";
    if (p.eyebrow) html += '<div class="eyebrow">' + esc(p.eyebrow) + "</div>";
    if (p.title) {
      const titleClass = p.titleClass ? ' class="' + esc(p.titleClass) + '"' : "";
      const titleHtml = p.href && !anchorCard ? '<a class="card-link" href="' + esc(p.href) + '">' + esc(p.title) + "</a>" : esc(p.title);
      html += "<" + titleTag + titleClass + ">" + titleHtml + "</" + titleTag + ">";
    }
    if (p.text) html += '<p class="' + esc(p.textClass || "") + '">' + esc(p.text) + "</p>";
    if (p.extra) html += p.extra;
    if (p.meta) html += '<div class="' + esc(p.metaClass || "story-meta") + '">' + p.meta + "</div>";
    html += "</" + tag + ">";
    return html;
  }

  function statTile(props) {
    const p = props || {};
    const tag = p.href ? "a" : "div";
    const attrs = Object.assign({ class: "stat" + (p.className ? " " + p.className : "") }, p.attrs || {});
    if (p.href) attrs.href = p.href;
    return "<" + tag + attrsToString(attrs) + '><div class="num">' + esc(p.num) + '</div><div class="label">' + esc(p.label) + "</div></" + tag + ">";
  }

  function sectionHead(props) {
    const p = props || {};
    return '<div class="section-head"><div><div class="eyebrow">' + esc(p.eyebrow || "") + "</div><h2>" + esc(p.title || "") + "</h2></div>" + (p.lead ? "<p>" + esc(p.lead) + "</p>" : "") + "</div>";
  }

  function kv(rows) {
    return '<dl class="kv">' + (rows || []).map((row) => {
      const value = row.html != null ? row.html : esc(row.value);
      return "<dt>" + esc(row.label) + "</dt><dd>" + value + "</dd>";
    }).join("") + "</dl>";
  }

  function acCard(props) {
    const p = props || {};
    const typeClass = "badge-ac-" + String(p.type || "").toLowerCase();
    function row(label, lines) {
      const list = Array.isArray(lines) ? lines : [lines || ""];
      const body = list.map((line, index) => (index === 0 ? "" : '<br><span class="ac-and">' + esc(t("ac.and")) + "</span>") + esc(line)).join("");
      return '<div class="ac-row"><dt>' + esc(label) + "</dt><dd>" + body + "</dd></div>";
    }
    return '<article class="ac-card" id="' + esc(p.id) + '">' +
      '<div class="ac-head"><strong>' + esc(p.id) + "</strong>" + badge(p.type, typeClass) + badge(p.verification || "", "badge-notrun") + "</div>" +
      '<div class="ac-body">' + (p.asA ? '<p class="ac-actor muted small">' + esc(p.asA) + "</p>" : "") + '<h4 class="ac-title">' + esc(p.scenario) + "</h4>" +
      '<dl class="ac-rows">' + row(t("ac.given"), p.given) + row(t("ac.when"), p.when) + row(t("ac.then"), p.then) + "</dl>" +
      '<details class="gherkin-toggle"><summary>' + esc(t("ac.showGherkin")) + '</summary><pre class="gherkin">' + esc(p.gherkin) + "</pre></details>" +
      "</div></article>";
  }

  function journeyStep(props) {
    const p = props || {};
    const storyHref = "#/stories/" + encodeURIComponent(p.storyId);
    const acHref = storyHref + "?ac=" + encodeURIComponent(p.acId);
    return '<li class="jstep" id="step-' + esc(p.no) + '">' +
      '<span class="jstep-no">' + esc(p.no) + "</span>" +
      '<div><div class="eyebrow">' + esc(p.stageName) + " · " + esc(p.personaName) + "</div>" +
      '<div class="jstep-links"><a href="' + storyHref + '">' + esc(p.storyId) + " " + esc(p.storyTitle) + "</a>" +
      '<a class="chip" href="' + acHref + '">' + esc(p.acId) + "</a>" +
      "<span>" + esc(p.acScenario) + "</span></div>" +
      '<div class="muted small">' + esc(t("journeys.handoff", { handoff: p.handoff || "" })) + "</div></div></li>";
  }

  function emptyState(props) {
    const p = props || {};
    return '<div class="empty-state"><p>' + esc(p.message || "") + "</p>" + (p.actionLabel ? '<button class="btn" type="button" data-clear-filters>' + esc(p.actionLabel) + "</button>" : "") + "</div>";
  }

  function banner(props) {
    const p = props || {};
    return '<div class="' + (p.kind === "gap" ? "gap-banner" : "ok-banner") + '"><strong>' + esc(p.strong || "") + "</strong> " + esc(p.text || "") + "</div>";
  }

  function button(props) {
    const p = props || {};
    const tag = p.href ? "a" : "button";
    const attrs = Object.assign({ class: "btn" + (p.className ? " " + p.className : "") }, p.attrs || {});
    if (p.href) {
      attrs.href = p.href;
      if (p.target) attrs.target = p.target;
      if (p.rel) attrs.rel = p.rel;
    } else {
      attrs.type = "button";
    }
    return "<" + tag + attrsToString(attrs) + ">" + esc(p.label || "") + "</" + tag + ">";
  }

  window.UIC = { esc: esc, t: t, plural: plural, badge: badge, routeBadge: routeBadge, statusLabel: statusLabel, statusClass: statusClass, statusBadge: statusBadge, chip: chip, card: card, statTile: statTile, sectionHead: sectionHead, kv: kv, acCard: acCard, journeyStep: journeyStep, emptyState: emptyState, banner: banner, button: button };
})();
