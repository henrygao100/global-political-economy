// Cloudflare Worker: live data API for the Global Political Economy site.
//   GET /markets                      quotes for indices, commodities, FX, rates      (cached 60s)
//   GET /news                         headlines for the 10 full-profile countries      (cached 1h)
//   GET /news?id=<id>&name=<Country>  headlines for any single country                 (cached 1h)
//   GET /predictions?q=&must=&n=&to=  prediction-market odds from Polymarket           (cached 60s)
// Browsers can't call these upstream sources directly (no CORS), so this proxies and caches.

const MARKET_TTL = 60, NEWS_TTL = 3600, PRED_TTL = 60;
const CACHE_VERSION = "v19";

const GROUPS = {
  "Equity indices": [["^GSPC", "S&P 500"], ["^IXIC", "Nasdaq"], ["^DJI", "Dow Jones"], ["^FTSE", "FTSE 100"], ["^GDAXI", "DAX"], ["^FCHI", "CAC 40"], ["^N225", "Nikkei 225"], ["000001.SS", "Shanghai Comp."], ["^NSEI", "Nifty 50"], ["^BVSP", "Bovespa"]],
  "Commodities": [["CL=F", "WTI crude"], ["BZ=F", "Brent crude"], ["NG=F", "Natural gas"], ["GC=F", "Gold"], ["SI=F", "Silver"], ["HG=F", "Copper"], ["ZW=F", "Wheat"]],
  "Currencies": [["DX-Y.NYB", "US Dollar Index"], ["EURUSD=X", "EUR/USD"], ["USDJPY=X", "USD/JPY"], ["USDCNY=X", "USD/CNY"], ["GBPUSD=X", "GBP/USD"]],
  "Rates & risk": [["^TNX", "US 10Y yield"], ["^VIX", "VIX (fear gauge)"], ["BTC-USD", "Bitcoin"]]
};

const COUNTRY_QUERIES = {
  china: "China", usa: "United States", russia: "Russia", japan: "Japan", france: "France",
  india: "India", uk: "United Kingdom", brazil: "Brazil", nigeria: "Nigeria", germany: "Germany"
};
const GUARDIAN = {
  china: "world/china", usa: "us-news/us-politics", russia: "world/russia", japan: "world/japan", france: "world/france",
  india: "world/india", uk: "politics", brazil: "world/brazil", nigeria: "world/nigeria", germany: "world/germany"
};
const MAX_PER_SOURCE = 2;
const MAX_AGE_MS = 30 * 24 * 3600 * 1000;

const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET", "Content-Type": "application/json; charset=utf-8" };

// ---------- markets ----------
async function quote(sym) {
  const r = await fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sym)}?range=1mo&interval=1d`, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!r.ok) throw new Error(`${sym}: HTTP ${r.status}`);
  const res = (await r.json()).chart.result[0];
  const closes = res.indicators.quote[0].close.filter(v => v != null);
  // regularMarketPrice is the live price; closes[] is daily history for the sparkline.
  // Daily change compares the live price with the previous session's close (second-to-last daily candle).
  // Do NOT use meta.chartPreviousClose: for a 1-month range it is the close from before the window, i.e. a month ago.
  const last = res.meta.regularMarketPrice ?? closes[closes.length - 1];
  const prev = closes.length >= 2 ? closes[closes.length - 2] : last;
  return { v: +last.toFixed(4), chg: +(((last - prev) / prev) * 100).toFixed(2), spark: [...closes.slice(0, -1), last].map(v => +v.toFixed(4)) };
}

async function markets() {
  const groups = {};
  await Promise.all(Object.entries(GROUPS).map(async ([g, items]) => {
    groups[g] = await Promise.all(items.map(async ([sym, name]) => {
      try { return { sym, name, ...(await quote(sym)) }; } catch { return { sym, name, v: null }; }
    }));
  }));
  return { asof: new Date().toISOString(), groups };
}

// ---------- news ----------
// Headlines come from Bing News and the Guardian; categories are assigned by a small AI model (see aiClassify).
const decode = s => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&#x([0-9a-f]+);/gi, (m, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#([0-9]+);/g, (m, n) => String.fromCodePoint(+n)).replace(/&amp;/g, "&").trim();
const tag = (x, t) => { const m = x.match(new RegExp("<" + t + "[^>]*>([^]*?)</" + t + ">")); return m ? decode(m[1]) : ""; };

// Order matters: peace/deal news is Progress even though it mentions war words; problems beat generic good-news words.
const RE_PEACE = /(peace (talks|deal|agreement|accord|plan|process)|ceasefire (deal|agreement|agreed|holds|talks)|truce|treaty|accord|reconciliation)/;
const RE_GEO = /(war|attack|strike|missile|troops|military|sanction|tension|clash|invasion|ceasefire|nuclear|drone|airstrike|border)/;
const RE_HEADWINDS = /(crisis|protest|crash|collapse|flood|famine|shortage|recession|default|unrest|killed|scandal|slump|layoffs|downgrade|plunge|deficit|strain|outbreak|drought|wildfire|inflation (surge|spike|jump)|debt (crisis|distress)|blackout|corruption|shutdown|cuts)/;
const RE_PROGRESS = /(breakthrough|cure|vaccine|vaccination|new treatment|clinical trial|eradicat|malaria|tuberculosis|hiv|cancer drug|poverty|hunger|malnutrition|literacy|education access|clean water|sanitation|affordable housing|electricity access|renewable|solar|wind (farm|power|energy)|clean energy|green hydrogen|emissions (fall|cut|drop)|carbon (fall|cut|drop)|reforestation|biodiversity|recycling|first-ever|milestone|inaugurat)/;
function classify(title) {
  const t = title.toLowerCase();
  if (RE_PEACE.test(t)) return "Progress";
  if (RE_GEO.test(t)) return "Geopolitics";
  if (RE_HEADWINDS.test(t)) return "Headwinds";
  if (RE_PROGRESS.test(t)) return "Progress";
  if (/(election|vote|parliament|minister|president|coalition|government|court|law|bill)/.test(t)) return "Politics";
  return "Economy";
}

// ---- AI classification (Cloudflare Workers AI). Falls back to the keyword rules above if unavailable. ----
const CATEGORIES = ["Progress", "Headwinds", "Geopolitics", "Politics", "Economy", "Other"];
const AI_MODEL = "@cf/meta/llama-3.3-70b-instruct-fp8-fast"; // the 8B models mislabel too many headlines
const AI_BATCH = 24;
const aiStats = { ok: 0, total: 0 };
// Classify one batch. Output format is one line per headline ("3. Progress"), which small models follow more reliably than a JSON array.
async function aiBatch(env, titles) {
  const list = titles.map((t, i) => (i + 1) + ". " + t.slice(0, 160)).join("\n");
  const prompt = "Classify each news headline into one category:\n" +
    "Progress: real headway or a breakthrough by governments, companies, researchers or individuals on a widely agreed-upon social, economic or environmental problem, such as disease and medicine, poverty and hunger, education and literacy, clean water and sanitation, housing, access to electricity, climate and clean energy, pollution and biodiversity, or ending a conflict. Routine business deals, stock moves, trade disputes and partisan politics are NOT Progress.\n" +
    "Headwinds: problems such as crises, recessions, shortages, unrest, disasters, scandals, layoffs, debt, outbreaks, downgrades.\n" +
    "Geopolitics: war, military action, sanctions, security tension.\n" +
    "Politics: elections, governments, courts, legislation.\n" +
    "Economy: markets, prices, central banks, data releases, company deals and neutral business news.\n" +
    "Other: culture, film, music, sport, lifestyle, obituaries, reviews, travel, personal stories, anything not about politics or the economy.\n" +
    "Also rate each headline's importance from 1 to 5: 5 = major national or global significance (big policy, war, crisis, landmark deal or discovery), 3 = notable, 1 = minor, local or niche.\n" +
    "Reply with only lines like '1. Progress 4' (number, category, importance), one per headline.\n\nHeadlines:\n" + list;
  const out = await env.AI.run(AI_MODEL, { messages: [{ role: "user", content: prompt }], max_tokens: 20 + titles.length * 9, temperature: 0 });
  // Models return either {response} or an OpenAI-style {choices:[{message:{content}}]}
  const text = typeof out === "string" ? out : (out && (out.response || (out.choices && out.choices[0] && out.choices[0].message && out.choices[0].message.content))) || "";
  const res = new Array(titles.length).fill(null);
  for (const line of String(text).split("\n")) {
    const m = line.match(/^\s*(\d+)\s*[.:)\-]\s*([A-Za-z]+)[^0-9\n]*([1-5])?/);
    if (!m) continue;
    const i = parseInt(m[1], 10) - 1, cat = CATEGORIES.find(c => c.toLowerCase() === m[2].toLowerCase());
    if (cat && i >= 0 && i < titles.length) res[i] = { cat, imp: m[3] ? parseInt(m[3], 10) : 3 };
  }
  return res;
}
async function aiClassify(env, titles) {
  if (!env || !env.AI || !titles.length) return null;
  const out = [];
  for (let i = 0; i < titles.length; i += AI_BATCH) {
    let part;
    try { part = await aiBatch(env, titles.slice(i, i + AI_BATCH)); } catch { part = new Array(Math.min(AI_BATCH, titles.length - i)).fill(null); }
    out.push(...part);
  }
  aiStats.total += out.length; aiStats.ok += out.filter(Boolean).length;
  return out;
}

async function rss(url) {
  const r = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!r.ok) throw new Error(url.split("/")[2] + " HTTP " + r.status);
  const xml = await r.text();
  return [...xml.matchAll(/<item>([^]*?)<\/item>/g)].map(m => m[1]);
}

// Guardian sections that are not news about politics or the economy.
const NON_NEWS = /theguardian\.com\/(film|music|culture|books|stage|tv-and-radio|artanddesign|lifeandstyle|sport|football|travel|food|fashion|games|games|crosswords|technology\/games|society\/obituaries|[a-z-]+\/(gallery|picture|video)|news\/gallery|world\/gallery|[a-z]+\/series\/)/;
// Bing wraps article links in a tracking redirect; the real URL is in the "url" parameter.
function bingUrl(link) { try { return new URL(link).searchParams.get("url") || link; } catch { return link; } }

// One broad search plus four targeted "good news" searches. Plain phrasing works far better with Bing than long OR chains.
const BING_GENERAL = "economy politics";
// Short, natural phrases return far more results than long keyword strings. The AI filters for genuine problem-solving.
const BING_PROGRESS = [
  "health vaccine",
  "poverty education",
  "renewable energy",
  "climate emissions",
  "infrastructure project",
  "peace talks"
];
async function fromBing(name, topics, fromProgress) {
  const items = await rss("https://www.bing.com/news/search?format=rss&q=" + encodeURIComponent(name + " " + topics));
  return items.map(it => ({ head: tag(it, "title"), url: bingUrl(tag(it, "link")), source: tag(it, "News:Source"), date: new Date(tag(it, "pubDate")), fromProgress }));
}
async function fromGuardian(id) {
  const items = await rss("https://www.theguardian.com/" + GUARDIAN[id] + "/rss");
  return items.map(it => ({ head: tag(it, "title"), url: tag(it, "link"), source: "The Guardian", date: new Date(tag(it, "pubDate")) }));
}

async function countryNews(id, name, env) {
  const general = [fromBing(name, BING_GENERAL, false)];
  if (GUARDIAN[id]) general.push(fromGuardian(id));
  const [gRes, ...pRes] = await Promise.all([Promise.allSettled(general), ...BING_PROGRESS.map(t => Promise.allSettled([fromBing(name, t, true)]))]);
  const flat = rs => rs.flatMap(r => (r.status === "fulfilled" ? r.value : []));
  const generalItems = flat(gRes), progressSets = pRes.map(flat);
  if (!generalItems.length && !progressSets.some(s => s.length)) throw new Error("no news sources responded");
  const now = Date.now();
  const ok = n => n.head && n.url && !isNaN(n.date) && now - n.date < MAX_AGE_MS && !NON_NEWS.test(n.url);
  const byDate = (x, y) => y.date - x.date;
  // Candidate pool: newest general headlines plus the newest few from each targeted search.
  const candidates = [...generalItems.filter(ok).sort(byDate).slice(0, 14), ...progressSets.flatMap(s => s.filter(ok).sort(byDate).slice(0, 4))];
  // Group near-duplicate headlines (same story from several outlets) so each story appears once.
  const toks = h => new Set(h.toLowerCase().replace(/[^a-z0-9 ]+/g, " ").split(" ").filter(x => x.length > 3));
  const sim = (x, y) => { let inter = 0; for (const t of x) if (y.has(t)) inter++; const uni = x.size + y.size - inter; return uni ? inter / uni : 0; };
  const reps = [];
  const pool = candidates.filter(n => { const t = toks(n.head); if (reps.some(r => sim(t, r) >= 0.5)) return false; reps.push(t); return true; });
  const ai = await aiClassify(env, pool.map(n => n.head));
  // Coverage: number of distinct outlets with a similar headline (word overlap), a proxy for how big a story is.
  const allToks = [...generalItems, ...progressSets.flat()].filter(ok).map(n => ({ s: n.source || "?", t: toks(n.head) }));
  const coverage = h => {
    const a = toks(h); if (!a.size) return 1;
    const srcs = new Set();
    for (const o of allToks) if (sim(a, o.t) >= 0.5) srcs.add(o.s);
    return Math.max(1, srcs.size);
  };
  const items = pool.map((n, i) => {
    const r = ai && ai[i];
    return { head: n.head, url: n.url, source: n.source, date: n.date.toISOString(), type: (r && r.cat) || classify(n.head), imp: (r && r.imp) || 3, cov: coverage(n.head) };
  }).filter(i => i.type !== "Other")
  .sort((x, y) => (x.date < y.date ? 1 : -1));
  // No single outlet may supply more than MAX_PER_SOURCE headlines per country.
  const perSource = {};
  const diverse = items.filter(i => { const s = i.source || "?"; perSource[s] = (perSource[s] || 0) + 1; return perSource[s] <= MAX_PER_SOURCE; });
  // Keep the newest Progress stories even if they are older than other headlines.
  const progress = diverse.filter(i => i.type === "Progress").slice(0, 6);
  const rest = diverse.filter(i => i.type !== "Progress").slice(0, 14 - progress.length);
  return [...progress, ...rest].sort((x, y) => (x.date < y.date ? 1 : -1));
}

async function news(env) {
  const countries = {}, errors = {};
  aiStats.ok = 0; aiStats.total = 0;
  await Promise.all(Object.entries(COUNTRY_QUERIES).map(async ([id, name]) => {
    try { countries[id] = await countryNews(id, name, env); } catch (e) { errors[id] = e.message; countries[id] = []; }
  }));
  return { asof: new Date().toISOString(), countries, errors, ai: { classified: aiStats.ok, of: aiStats.total } };
}

// ---------- prediction markets (Polymarket public search) ----------
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function toOutcomes(markets) {
  const out = markets.filter(m => m.active && !m.closed).map(m => {
    let prices = m.outcomePrices; if (typeof prices === "string") { try { prices = JSON.parse(prices); } catch { prices = []; } }
    const p = parseFloat((prices || [])[0]);
    return { label: (m.groupItemTitle || m.question || "").slice(0, 90), p: isNaN(p) ? null : p };
  }).filter(o => o.p != null);
  // Single yes/no market: label it clearly
  if (out.length === 1) out[0].label = "Yes";
  return out.sort((a, b) => b.p - a.p).slice(0, 5);
}

// q: search text. must: keyword groups separated by ";", alternatives within a group separated by "|".
// Every group must appear in the event title or one of its market questions (e.g. "france|french;president").
// n: how many events to return, ranked by trading volume. from/to: earliest/latest market end date (YYYY-MM-DD).
async function predictions(q, must, n, to, from) {
  const url = "https://gamma-api.polymarket.com/public-search?" + new URLSearchParams({ q, limit_per_type: "25", events_status: "active" });
  const r = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!r.ok) throw new Error("polymarket HTTP " + r.status);
  const events = (await r.json()).events || [];
  const groups = (must ? must.split(";") : []).filter(Boolean).map(g => new RegExp(g.split("|").map(esc).join("|"), "i"));
  const now = Date.now(), limit = to ? Date.parse(to) : Infinity, floor = Math.max(now, from ? Date.parse(from) : 0);
  const picked = events
    .filter(e => e.active && !e.closed && e.endDate && Date.parse(e.endDate) > floor && Date.parse(e.endDate) <= limit)
    .filter(e => { const text = e.title + " " + (e.markets || []).map(m => m.question || "").join(" "); return groups.every(g => g.test(text)); })
    .map(e => ({ e, out: toOutcomes(e.markets || []) }))
    .filter(x => x.out.length)
    .sort((a, b) => (b.e.volume || 0) - (a.e.volume || 0))
    .slice(0, n)
    .map(({ e, out }) => ({ title: e.title, url: "https://polymarket.com/event/" + e.slug, volume: Math.round(e.volume || 0), end: e.endDate, outcomes: out }));
  return { asof: new Date().toISOString(), source: "Polymarket", events: picked };
}

// ---------- plumbing ----------
async function cached(request, ctx, ttl, produce) {
  const u = new URL(request.url), cache = caches.default;
  const key = new Request(u.origin + "/" + CACHE_VERSION + u.pathname + u.search);
  const hit = await cache.match(key);
  if (hit) return new Response(hit.body, { headers: { ...CORS, "X-Cache": "HIT", "Cache-Control": `public, max-age=${ttl}` } });
  const data = await produce();
  // Don't cache an all-empty news result: it would stick for an hour.
  const empty = (data.countries && Object.values(data.countries).every(a => !a.length)) || (data.items && !data.items.length);
  if (empty) return new Response(JSON.stringify(data), { headers: { ...CORS, "Cache-Control": "no-store" } });
  const res = new Response(JSON.stringify(data), { headers: { ...CORS, "Cache-Control": `public, max-age=${ttl}` } });
  ctx.waitUntil(cache.put(key, res.clone()));
  return res;
}

export default {
  async fetch(request, env, ctx) {
    if (request.method === "OPTIONS") return new Response(null, { headers: CORS });
    const u = new URL(request.url), p = u.searchParams;
    try {
      if (u.pathname === "/markets") return await cached(request, ctx, MARKET_TTL, markets);
      if (u.pathname === "/news") {
        const name = (p.get("name") || "").slice(0, 60);
        if (name) return await cached(request, ctx, NEWS_TTL, async () => ({ asof: new Date().toISOString(), items: await countryNews(p.get("id") || "", name, env) }));
        return await cached(request, ctx, NEWS_TTL, () => news(env));
      }
      if (u.pathname === "/predictions") {
        const q = (p.get("q") || "").slice(0, 100);
        if (!q) return new Response(JSON.stringify({ error: "missing q" }), { status: 400, headers: CORS });
        const n = Math.min(parseInt(p.get("n") || "1", 10) || 1, 10);
        return await cached(request, ctx, PRED_TTL, () => predictions(q, (p.get("must") || "").slice(0, 100), n, p.get("to"), p.get("from")));
      }
    } catch (e) {
      return new Response(JSON.stringify({ error: String(e.message || e) }), { status: 502, headers: CORS });
    }
    return new Response(JSON.stringify({ endpoints: ["/markets", "/news", "/news?id=&name=", "/predictions?q=&must=&n=&to="] }), { headers: CORS });
  }
};
