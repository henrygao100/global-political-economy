// Shared helpers
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function composite(c) {
  const v = Object.values(c.scores);
  return Math.round(v.reduce((a, b) => a + b, 0) / v.length);
}
function riskLabel(n) {
  return n >= 65 ? ["Very high", "r-vh"] : n >= 50 ? ["High", "r-h"] : n >= 35 ? ["Moderate", "r-m"] : ["Low", "r-l"];
}
function sparkline(vals, w = 120, h = 36) {
  const min = Math.min(...vals), max = Math.max(...vals), rng = max - min || 1;
  const pts = vals.map((v, i) => [(i / (vals.length - 1)) * (w - 4) + 2, h - 3 - ((v - min) / rng) * (h - 6)]);
  const up = vals[vals.length - 1] >= vals[0];
  const d = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  return `<svg class="spark ${up ? "up" : "down"}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><path d="${d}" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}
function newsCard(n, c) {
  const tag = { Problem: "t-red", Breakthrough: "t-green", Politics: "t-blue", Economy: "t-amber", Geopolitics: "t-purple" }[n.type] || "t-blue";
  return `<article class="news-item">
    <div class="news-meta"><span class="tag ${tag}">${esc(n.type)}</span>
      ${c ? `<a class="chip" href="country.html?c=${c.id}">${esc(c.code)} ${esc(c.name)}</a>` : ""}
      ${n.sample ? `<span class="sample" title="Placeholder until a live news feed is connected">sample</span>` : ""}</div>
    <h4><a href="${esc(n.url || "https://www.bing.com/news/search?q=" + encodeURIComponent(n.head))}" target="_blank" rel="noopener noreferrer">${esc(n.head)}</a></h4>
    ${n.sum ? `<p>${esc(n.sum)}</p>` : ""}
    ${n.source ? `<p class="mini">${esc(n.source)} · ${timeAgo(n.date)}</p>` : ""}</article>`;
}
function timeAgo(iso) {
  const m = Math.max(0, Math.round((Date.now() - new Date(iso)) / 60000));
  return m < 60 ? m + "m ago" : m < 1440 ? Math.round(m / 60) + "h ago" : Math.round(m / 1440) + "d ago";
}

// Live data: poll the Worker API (js/config.js). Markets every 60s, news every hour.
// Pauses while the tab is hidden and refreshes immediately when it becomes visible again.
async function api(path) {
  const r = await fetch(window.API_BASE + path, { cache: "no-store" });
  if (!r.ok) throw new Error(path + " " + r.status);
  return r.json();
}
function poll(fn, ms) {
  if (!window.API_BASE) return;
  let last = 0;
  const tick = async () => {
    if (document.hidden || Date.now() - last < ms - 1000) return;
    last = Date.now();
    try { await fn(); } catch (e) { console.warn("live update failed", e.message); }
  };
  tick(); setInterval(tick, ms);
  document.addEventListener("visibilitychange", tick);
}
const MARKET_MS = 60 * 1000, NEWS_MS = 60 * 60 * 1000;
function liveNews(data) {
  COUNTRIES.forEach(c => {
    const items = data.countries[c.id];
    if (items && items.length) c.news = items;
  });
  window.NEWS_LIVE = data.asof;
}
function topbar(active) {
  return `<header class="topbar"><div class="wrap bar">
    <a class="brand" href="index.html"><span class="logo">◈</span> Global Political Economy</a>
    <nav><a href="index.html" class="${active === "home" ? "on" : ""}">Markets</a>
    <a href="index.html#conflict">Conflict</a><a href="index.html#news">News</a><a href="index.html#countries">Countries</a></nav>
    <input id="search" type="search" placeholder="Search countries…" autocomplete="off" aria-label="Search countries">
    <div id="results" class="results" hidden></div></div></header>`;
}
function wireSearch() {
  const inp = $("#search"), box = $("#results");
  inp.addEventListener("input", () => {
    const q = inp.value.trim().toLowerCase();
    const hits = q ? COUNTRIES.filter(c => c.name.toLowerCase().includes(q) || c.region.toLowerCase().includes(q)) : [];
    box.hidden = !q;
    box.innerHTML = hits.length ? hits.map(c => `<a href="country.html?c=${c.id}"><b>${esc(c.code)}</b> ${esc(c.name)}<span>${esc(c.region)}</span></a>`).join("") : `<div class="none">No match</div>`;
  });
  document.addEventListener("click", e => { if (!e.target.closest(".bar")) box.hidden = true; });
}
function footer() {
  return `<footer class="wrap foot">Risk scores are an illustrative editorial index, not investment advice. Macro statistics: IMF World Economic Outlook (latest year may be an estimate); other indicators approximate and unverified. Markets: delayed snapshot from an unofficial feed. Items tagged “sample” are placeholders.</footer>`;
}

// Merge live IMF data (js/live.js) over the static fallbacks in data.js
(function mergeLive() {
  if (!window.LIVE || !window.COUNTRIES) return;
  const L = window.LIVE;
  COUNTRIES.forEach(c => {
    const l = L.countries[c.id]; if (!l) return;
    Object.assign(c.stats, l.stats);
    if (l.growth) c.growth = l.growth;
  });
  const n = COUNTRIES[0].growth.length;
  window.GROWTH_YEARS = Array.from({ length: n }, (_, i) => L.year - n + 1 + i);
})();

function marketRow(m) {
  const up = m.chg >= 0, dp = m.v >= 1000 ? 0 : m.v >= 100 ? 1 : 2;
  const val = m.v == null ? "—" : m.v.toLocaleString(undefined, { minimumFractionDigits: dp, maximumFractionDigits: dp });
  return `<div class="mrow"><span class="mname">${esc(m.name)}</span>${m.spark ? sparkline(m.spark, 70, 24) : "<span></span>"}<span class="mval">${val}</span><span class="mchg ${m.v == null ? "" : up ? "good" : "bad"}">${m.v == null ? "" : (up ? "+" : "") + m.chg.toFixed(2) + "%"}</span></div>`;
}
function conflictCard(x) {
  const sev = ["", ["Watch", "t-blue"], ["Serious", "t-amber"], ["Severe", "t-red"]][x.sev];
  const chips = x.c.map(id => { const c = COUNTRIES.find(k => k.id === id); return c ? `<a class="chip" href="country.html?c=${c.id}">${esc(c.code)}</a>` : ""; }).join(" ");
  return `<div class="risk-item"><span class="tag ${sev[1]}">${sev[0]}</span><b>${esc(x.t)}</b><div class="mini" style="font-size:14px">${esc(x.d)}</div><div style="margin-top:4px">${chips}</div></div>`;
}
