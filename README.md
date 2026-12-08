# Global Political Economy

Static site tracking markets, commodities, conflict, trade tensions and country risk for 10 major countries.

- `index.html` – macro home page; `country.html?c=<id>` – country article
- `js/data.js` – country content; `js/conflicts.js` – hand-curated conflict tracker (review regularly)
- `js/live.js` – IMF WEO macro data, `js/markets.js` – market snapshot (both auto-generated)
- `scripts/` – `node scripts/fetch-imf.mjs`, `node scripts/fetch-markets.mjs`
- `.github/workflows/refresh-data.yml` – refreshes the two data files each weekday

Notes: risk scores are an illustrative editorial index. Market data uses an unofficial Yahoo endpoint (prototype only). News items marked "sample" are placeholders.
