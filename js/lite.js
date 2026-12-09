// Concise political and economic profiles for the countries without a hand-built full profile.
// Data lives in js/lite-*.js as one line per country:
//   id | capital | government | summary | political | parties | economy | strengths | risks
// parties:   "Name ~ position ~ agenda ;; ..."
// strengths: "Name ~ detail ;; ..."          risks: "Title ~ description ;; ..."
// Compiled from background knowledge (no leader names, which change). Figures are approximate; verify
// current governments, coalitions and election results before relying on them.

(function () {
  const split = (s, sep) => s.split(" " + sep + " ").map(x => x.trim()).filter(Boolean);
  window.LITE = {};
  (window.LITE_RAW || "").split("\n").forEach(line => {
    line = line.trim(); if (!line) return;
    const f = line.split(" | ").map(x => x.trim());
    if (f.length < 9) { console.warn("bad profile row:", line.slice(0, 40)); return; }
    const [id, capital, government, summary, political, parties, economy, strengths, risks] = f;
    LITE[id] = {
      capital, government, summary, political, economy,
      partiesNote: "Main political forces. Coalitions and rankings change with elections; verify against current results.",
      parties: split(parties, ";;").map(p => { const [n, s, a] = p.split(" ~ "); return { n, s, a }; }),
      companies: split(strengths, ";;").map(p => { const [n, d] = p.split(" ~ "); return { n, d }; }),
      risks: split(risks, ";;").map(p => { const [t, d] = p.split(" ~ "); return { t, d }; })
    };
  });
})();
