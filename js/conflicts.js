// Editorial conflict tracker. Hand-curated; review and update regularly (see "reviewed").
// c = ids of the 10 tracked countries involved. sev: 1 (watch) .. 3 (severe).
window.CONFLICTS_REVIEWED = "Needs review: written from background knowledge, not live reporting";
window.CONFLICTS = {
  physical: {
    title: "Physical conflict", blurb: "Armed conflicts, insurgencies and military flashpoints.",
    items: [
      { t: "Russia–Ukraine war", c: ["russia", "usa", "uk", "france", "germany"], sev: 3, d: "The largest land war in Europe since 1945. Drives Western military aid, sanctions, energy-market shifts and NATO rearmament." },
      { t: "Middle East regional conflict", c: ["usa", "uk", "france"], sev: 3, d: "Gaza, Lebanon, Yemen/Red Sea shipping and Iran-linked tensions keep oil, shipping insurance and Western diplomacy under strain." },
      { t: "Taiwan Strait", c: ["china", "usa", "japan"], sev: 2, d: "Military exercises and gray-zone pressure around Taiwan. A crisis would hit semiconductors and global trade." },
      { t: "Sahel and Nigeria insecurity", c: ["nigeria", "france"], sev: 2, d: "Jihadist insurgency, banditry and coups across the Sahel; Boko Haram/ISWAP in northeast Nigeria; France's military withdrawal from the region." },
      { t: "India–Pakistan and India–China borders", c: ["india", "china"], sev: 2, d: "Nuclear-armed neighbors with unresolved disputes; periodic flare-ups in Kashmir and along the Himalayan border." },
      { t: "Korean Peninsula", c: ["japan", "usa", "china", "russia"], sev: 1, d: "North Korean missile testing and deepening Russia–North Korea ties concern Japan and the US." }
    ]
  },
  nonviolent: {
    title: "Non-violent conflict", blurb: "Sanctions, cyber operations, disinformation, diplomatic and political confrontation.",
    items: [
      { t: "Western sanctions on Russia", c: ["russia", "usa", "uk", "france", "germany", "japan"], sev: 3, d: "Asset freezes, energy price caps and export controls; Russia's workaround trade routes via India, China and others." },
      { t: "Cyber operations and espionage", c: ["china", "russia", "usa", "uk"], sev: 2, d: "State-linked intrusions into government and critical infrastructure; ransomware economy with ties to safe havens." },
      { t: "Disinformation and election interference", c: ["russia", "usa", "france", "germany", "brazil"], sev: 2, d: "Influence campaigns and platform manipulation around elections in Western democracies and Brazil." },
      { t: "Political polarization and protest", c: ["usa", "france", "brazil", "nigeria"], sev: 1, d: "Mass protests, contested institutions and strikes shape policy risk, even without violence." },
      { t: "Energy and resource leverage", c: ["russia", "germany", "china"], sev: 2, d: "Gas supply cutoffs and critical-mineral export curbs used as geopolitical tools." }
    ]
  },
  trade: {
    title: "Trade tensions & IP", blurb: "Tariffs, export controls, technology rivalry and intellectual-property disputes.",
    items: [
      { t: "US–China tariffs and chip controls", c: ["usa", "china"], sev: 3, d: "Tariff escalation and restrictions on advanced semiconductors and AI hardware; China's counter-controls on rare earths." },
      { t: "Intellectual property and tech transfer", c: ["china", "usa", "germany", "japan"], sev: 2, d: "Allegations of IP theft, forced technology transfer and industrial espionage; patent and trade-secret litigation." },
      { t: "EU–China EV and subsidy disputes", c: ["china", "germany", "france"], sev: 2, d: "EU tariffs on Chinese electric vehicles and probes into subsidies; Chinese retaliation targeting European goods." },
      { t: "Allied tariffs and trade-deal friction", c: ["usa", "uk", "japan", "germany", "france", "india", "brazil"], sev: 2, d: "Shifting US tariffs strain relations with allies and large emerging markets; WTO dispute system is largely sidelined." },
      { t: "Carbon border and green-subsidy rivalry", c: ["usa", "germany", "france", "india", "china"], sev: 1, d: "EU carbon border tax, US clean-energy subsidies and Chinese overcapacity in solar and batteries." }
    ]
  }
};
