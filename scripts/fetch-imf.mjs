// Pulls macro indicators from the IMF SDMX API (WEO dataset) and writes js/live.js.
// Run: node scripts/fetch-imf.mjs   (Node 18+). No API key needed.
import { writeFileSync } from "node:fs";

const COUNTRIES = { china: "CHN", usa: "USA", russia: "RUS", japan: "JPN", france: "FRA", india: "IND", uk: "GBR", brazil: "BRA", nigeria: "NGA", germany: "DEU" };
// stat key -> [WEO indicator, divisor, decimals]
const IND = { growth: ["NGDP_RPCH", 1, 1], inflation: ["PCPIPCH", 1, 1], unemp: ["LUR", 1, 1], gdp: ["NGDPD", 1e12, 2], gdppc: ["NGDPDPC", 1, 0], pop: ["LP", 1e6, 1], debt: ["GGXWDG_NGDP", 1, 0] };
const HIST_FROM = 1996, FIRST = 2019, LAST_ACTUAL = new Date().getFullYear() - 1; // latest full year (IMF: may be an estimate)

async function series(code, ind) {
  const url = `https://api.imf.org/external/sdmx/2.1/data/IMF.RES,WEO/${code}.${ind}.A?startPeriod=${HIST_FROM}&endPeriod=${LAST_ACTUAL + 1}`;
  const r = await fetch(url, { headers: { Accept: "application/json", "User-Agent": "Mozilla/5.0" } });
  if (!r.ok) throw new Error(`${code} ${ind}: HTTP ${r.status}`);
  const j = await r.json();
  const times = j.structure.dimensions.observation[0].values.map(v => +v.id);
  const obs = Object.values(j.dataSets[0].series)[0]?.observations || {};
  const out = {};
  for (const [i, v] of Object.entries(obs)) out[times[i]] = parseFloat(v[0]);
  return out;
}

// {year: value} for HIST_FROM..LAST_ACTUAL, skipping missing years
const histArr = (s, div, dec = 2) => Object.fromEntries(Object.entries(s).filter(([y]) => +y <= LAST_ACTUAL).map(([y, v]) => [y, +(v / div).toFixed(dec)]));

const live = { asof: new Date().toISOString().slice(0, 10), source: "IMF World Economic Outlook (api.imf.org)", year: LAST_ACTUAL, countries: {} };
for (const [id, code] of Object.entries(COUNTRIES)) {
  const stats = {}, c = {};
  for (const [k, [ind, div, dec]] of Object.entries(IND)) {
    try {
      const s = await series(code, ind);
      const v = s[LAST_ACTUAL];
      if (v != null) stats[k] = +(v / div).toFixed(dec);
      if (k === "growth") c.growth = Array.from({ length: LAST_ACTUAL - FIRST + 1 }, (_, i) => +(s[FIRST + i] ?? 0).toFixed(1));
      if (k === "growth") c.growthHist = histArr(s, 1);
      if (k === "gdp") c.gdpHist = histArr(s, 1e12, 3);
      if (k === "growth" && s[LAST_ACTUAL + 1] != null) c.growthForecast = +s[LAST_ACTUAL + 1].toFixed(1);
    } catch (e) { console.warn("skip", e.message); }
  }
  live.countries[id] = { stats, ...c };
  console.log(id, stats);
}
writeFileSync(new URL("../js/live.js", import.meta.url), "window.LIVE = " + JSON.stringify(live, null, 1) + ";\n");
console.log("wrote js/live.js");
