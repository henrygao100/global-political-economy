 // Cloudflare Worker: live data API for the Global Political Economy site.
//   GET /markets  -> quotes for indices, commodities, FX, rates (cached 60s)
//   GET /news     -> recent headlines per tracked country (cached 1h)
// The browser can't call Yahoo/Google News directly (no CORS), so this proxies and caches.

const MARKET_TTL = 60, NEWS_TTL = 3600;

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
const TOPICS = "(economy OR politics OR election OR sanctions OR trade OR conflict OR inflation)";

const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET", "Content-Type": "application/json; charset=utf-8" };

async function quote(sym) {
  const r = await fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sym)}?range=1mo&interval=1d`, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!r.ok) throw new Error(`${sym}: HTTP ${r.status}`);
  const res = (await r.json()).chart.result[0];
  const closes = res.indicators.quote[0].close.filter(v => v != null);
  // regularMarketPrice is the live price; closes[] is daily history for the sparkline
  const last = res.meta.regularMarketPrice ?? closes[closes.length - 1];
  const prev = res.meta.chartPreviousClose ?? closes[closes.length - 2] ?? last;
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

const decode = s => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, "&").trim();
const tag = (x, t) => { const m = x.match(new RegExp("<" + t + "[^>]*>([^]*?)</" + t + ">")); return m ? decode(m[1]) : ""; };

function classify(title) {
  const t = title.toLowerCase();
  if (/(war|attack|strike|missile|troops|military|sanction|tension|clash|invasion|ceasefire|nuclear)/.test(t)) return "Geopolitics";
  if (/(breakthrough|launch|discover|first-ever|innovation|wins|approves|milestone|surge in exports)/.test(t)) return "Breakthrough";
  if (/(crisis|protest|crash|collapse|flood|famine|shortage|recession|default|unrest|killed|scandal|slump|layoffs)/.test(t)) return "Problem";
  if (/(election|vote|parliament|minister|president|coalition|government|court|law|bill)/.test(t)) return "Politics";
  return "Economy";
}

async function countryNews(id, name) {
  const q = encodeURIComponent(`${name} ${TOPICS} when:3d`);
  const r = await fetch(`https://news.google.com/rss/search?q=${q}&hl=en-US&gl=US&ceid=US:en`, { headers: { "User-Agent": "Mozilla/5.0" } });
  if (!r.ok) throw new Error(`news ${id}: HTTP ${r.status}`);
  const xml = await r.text();
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, 8).map(m => {
    const it = m[1], source = tag(it, "source");
    let head = tag(it, "title");
    if (source && head.endsWith(" - " + source)) head = head.slice(0, -(source.length + 3));
    return { head, url: tag(it, "link"), source, date: new Date(tag(it, "pubDate")).toISOString(), type: classify(head) };
  });
}

async function news() {
  const countries = {};
  await Promise.all(Object.entries(COUNTRY_QUERIES).map(async ([id, name]) => {
    try { countries[id] = await countryNews(id, name); } catch (e) { console.error(id, e.message); countries[id] = []; }
  }));
  return { asof: new Date().toISOString(), countries };
}

async function cached(request, ctx, ttl, produce) {
  const cache = caches.default, key = new Request(new URL(request.url).origin + new URL(request.url).pathname);
  const hit = await cache.match(key);
  if (hit) return new Response(hit.body, { headers: { ...CORS, "X-Cache": "HIT", "Cache-Control": `public, max-age=${ttl}` } });
  const body = JSON.stringify(await produce());
  const res = new Response(body, { headers: { ...CORS, "Cache-Control": `public, max-age=${ttl}` } });
  ctx.waitUntil(cache.put(key, res.clone()));
  return res;
}

export default {
  async fetch(request, env, ctx) {
    if (request.method === "OPTIONS") return new Response(null, { headers: CORS });
    const { pathname } = new URL(request.url);
    try {
      if (pathname === "/markets") return await cached(request, ctx, MARKET_TTL, markets);
      if (pathname === "/news") return await cached(request, ctx, NEWS_TTL, news);
    } catch (e) {
      return new Response(JSON.stringify({ error: String(e.message || e) }), { status: 502, headers: CORS });
    }
    return new Response(JSON.stringify({ endpoints: ["/markets", "/news"] }), { headers: CORS });
  }
};
