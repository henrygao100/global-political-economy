// Pulls macro indicators for every country in js/world.js from the IMF SDMX API (WEO dataset)
// and writes js/live.js. Run: node scripts/fetch-imf.mjs   (Node 18+). No API key needed.
import { writeFileSync } from "node:fs";

globalThis.window = globalThis;
await import("../js/world.js");

const HIST_FROM = 1996, FIRST = 2019, LAST_ACTUAL = new Date().getFullYear() - 1; // latest full year (IMF: may be an estimate)
// stat key -> [WEO indicator, divisor, decimals]
const IND = { growth: ["NGDP_RPCH", 1, 1], inflation: ["PCPIPCH", 1, 1], unemp: ["LUR", 1, 1], gdp: ["NGDPD", 1e12, 3], gdppc: ["NGDPDPC", 1, 0], pop: ["LP", 1e6, 2], debt: ["GGXWDG_NGDP", 1, 0] };

const byIso3 = Object.fromEntries(WORLD.map(w => [w.iso3, w.id]));
const keyList = WORLD.map(w => w.iso3).join("+");

// One request per indicator, all countries. Returns { iso3: { year: value } }
async function fetchIndicator(ind) {
  const url = `https://api.imf.org/external/sdmx/2.1/data/IMF.RES,WEO/${keyList}.${ind}.A?startPeriod=${HIST_FROM}&endPeriod=${LAST_ACTUAL + 1}`;
  const r = await fetch(url, { headers: { Accept: "application/json", "User-Agent": "Mozilla/5.0" } });
  if (!r.ok) throw new Error(`${ind}: HTTP ${r.status}`);
  const j = await r.json();
  const times = j.structure.dimensions.observation[0].values.map(v => +v.id);
  const countries = j.structure.dimensions.series.find(d => d.id === "COUNTRY").values.map(v => v.id);
  const out = {};
  for (const [key, ser] of Object.entries(j.dataSets[0].series)) {
    const iso = countries[+key.split(":")[0]], row = {};
    for (const [i, v] of Object.entries(ser.observations)) if (v[0] != null) row[times[i]] = parseFloat(v[0]);
    out[iso] = row;
  }
  return out;
}

const round = (v, d) => +v.toFixed(d);
const lastAvail = s => { for (let y = LAST_ACTUAL; y >= LAST_ACTUAL - 4; y--) if (s[y] != null) return s[y]; return null; };
const hist = (s, div, dec) => Object.fromEntries(Object.entries(s).filter(([y]) => +y <= LAST_ACTUAL).map(([y, v]) => [y, round(v / div, dec)]));

const live = { asof: new Date().toISOString().slice(0, 10), source: "IMF World Economic Outlook (api.imf.org)", year: LAST_ACTUAL, countries: {} };
for (const [k, [ind, div, dec]] of Object.entries(IND)) {
  const data = await fetchIndicator(ind);
  for (const [iso, s] of Object.entries(data)) {
    const id = byIso3[iso]; if (!id) continue;
    const c = (live.countries[id] ??= { stats: {} });
    const v = lastAvail(s);
    if (v != null) c.stats[k] = round(v / div, dec);
    if (k === "growth") {
      c.growthHist = hist(s, 1, 1);
      c.growth = Object.keys(c.growthHist).filter(y => +y >= FIRST).sort().map(y => c.growthHist[y]);
    }
    if (k === "gdp") c.gdpHist = hist(s, div, dec);
  }
  console.log(k, Object.keys(data).length, "countries");
}
const missing = WORLD.filter(w => !live.countries[w.id]).map(w => w.name);
if (missing.length) console.warn("No IMF data for:", missing.join(", "));
writeFileSync(new URL("../js/live.js", import.meta.url), "window.LIVE = " + JSON.stringify(live) + ";\n");
console.log("wrote js/live.js for", Object.keys(live.countries).length, "countries");
