// Editorial conflict tracker. Hand-curated; review and update regularly (see "reviewed").
// c = ids of the countries involved (any id from js/world.js, e.g. "sdn", "ukr", "china"). sev: 1 (watch) .. 3 (severe).
window.CONFLICTS_REVIEWED = "Needs review: written from background knowledge, not live reporting";
window.CONFLICTS = {
  physical: {
    title: "Physical conflict", blurb: "Armed conflicts, insurgencies and military flashpoints.",
    items: [
      { t: "Russia–Ukraine war", c: ["russia", "ukr", "blr", "pol", "usa", "uk", "france", "germany"], sev: 3, d: "The largest land war in Europe since 1945. Drives Western military aid, sanctions, energy-market shifts and NATO rearmament." },
      { t: "US–Israel war with Iran", c: ["irn", "isr", "usa", "kwt", "omn"], sev: 3, d: "Began with US and Israeli strikes on 28 February 2026. A disputed ceasefire has not reopened Hormuz safely, and oil prices respond to every incident." },
      { t: "Israel–Hezbollah war in Lebanon", c: ["lbn", "isr", "irn"], sev: 3, d: "Hezbollah joined the Iran war in March 2026; Israel has pushed deeper into southern Lebanon than at any time since 2000. Repeated ceasefires have had little effect." },
      { t: "Gaza war and ceasefire", c: ["isr", "usa", "egy"], sev: 2, d: "A ceasefire since October 2025 freed the hostages, but Hamas has not disarmed, Israel holds about 60% of Gaza and reconstruction has not begun." },
      { t: "Taiwan Strait", c: ["china", "twn", "usa", "japan"], sev: 2, d: "Military exercises and gray-zone pressure around Taiwan. A crisis would hit semiconductors and global trade." },
      { t: "Sahel and Nigeria insecurity", c: ["nigeria", "mli", "bfa", "ner", "tcd", "france"], sev: 2, d: "Jihadist insurgency, banditry and coups across the Sahel; Boko Haram/ISWAP in northeast Nigeria; France's military withdrawal from the region." },
      { t: "India–Pakistan and India–China borders", c: ["india", "pak", "china"], sev: 2, d: "Nuclear-armed neighbors with unresolved disputes; periodic flare-ups in Kashmir and along the Himalayan border." },
      { t: "Sudan civil war", c: ["sdn", "ssd", "tcd", "egy", "eth"], sev: 3, d: "The army and the Rapid Support Forces have fought since April 2023, causing the world's largest displacement and hunger crisis. The RSF took El Fasher in late 2025. Outside backers are reported on both sides; refugees strain Chad, South Sudan and Egypt." },
      { t: "Eastern DR Congo conflict", c: ["cod", "rwa", "bdi", "uga", "usa"], sev: 3, d: "The M23 rebel group, which Congo and UN experts say Rwanda backs, seized Goma and Bukavu in early 2025. US- and Qatar-brokered deals aim to end the fighting; the region holds much of the world's cobalt, copper and coltan." },
      { t: "Myanmar civil war", c: ["mmr", "china", "tha", "india", "bgd"], sev: 2, d: "Since the 2021 coup the military has fought resistance forces and ethnic armies across much of the country. Rare-earth mining, scam compounds and refugee flows spill into China, Thailand, India and Bangladesh." },
      { t: "Horn of Africa instability", c: ["eth", "eri", "som", "egy"], sev: 2, d: "Insurgency in Ethiopia's Amhara and Oromia regions, strained Ethiopia–Eritrea relations over Red Sea access, al-Shabaab's insurgency in Somalia, and the Nile dam dispute with Egypt." },
      { t: "Haiti gang crisis", c: ["hti", "dom", "usa"], sev: 2, d: "Armed gangs control most of Port-au-Prince, with mass displacement and no elected officials. A UN-backed security force is deployed; the Dominican Republic has tightened its border." },
      { t: "Pakistan–Afghanistan tensions", c: ["pak", "afg"], sev: 2, d: "Border clashes, Pakistani strikes and militant attacks linked to the Pakistani Taliban strain relations with the Taliban government in Kabul." },
      { t: "Criminal violence in the Americas", c: ["mex", "ecu", "col", "ven", "hti"], sev: 2, d: "Cartels and gangs drive some of the world's highest homicide rates and are drawing US military and policy attention." },
      { t: "Cabo Delgado insurgency", c: ["moz", "rwa"], sev: 1, d: "An Islamist insurgency in northern Mozambique threatens the large offshore LNG projects." },
      { t: "Korean Peninsula", c: ["kor", "japan", "usa", "china", "russia"], sev: 1, d: "North Korean missile testing and deepening Russia–North Korea ties concern Japan and the US." }
    ]
  },
  nonviolent: {
    title: "Non-violent conflict", blurb: "Sanctions, cyber operations, disinformation, diplomatic and political confrontation.",
    items: [
      { t: "Western sanctions on Russia", c: ["russia", "usa", "uk", "france", "germany", "japan"], sev: 3, d: "Asset freezes, energy price caps and export controls; Russia's workaround trade routes via India, China and others." },
      { t: "Cyber operations and espionage", c: ["china", "russia", "usa", "uk"], sev: 2, d: "State-linked intrusions into government and critical infrastructure; ransomware economy with ties to safe havens." },
      { t: "Disinformation and election interference", c: ["russia", "usa", "france", "germany", "brazil"], sev: 2, d: "Influence campaigns and platform manipulation around elections in Western democracies and Brazil." },
      { t: "Political polarization and protest", c: ["usa", "france", "brazil", "nigeria"], sev: 1, d: "Mass protests, contested institutions and strikes shape policy risk, even without violence." },
      { t: "Contested elections and protest crackdowns", c: ["geo", "srb", "tza", "moz", "cmr", "ken", "bgd", "npl"], sev: 1, d: "Disputed votes and mass protests in 2024-25 led to deadly crackdowns or government changes in several countries." },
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
      { t: "Critical minerals competition", c: ["cod", "china", "usa", "idn", "chl", "arg", "bol", "zwe", "gin"], sev: 2, d: "China dominates the refining of cobalt, lithium and rare earths. Producer states (DR Congo cobalt, Indonesia nickel with its raw-ore export ban, the lithium triangle) are using export curbs and new US and EU deals to gain leverage." },
      { t: "Carbon border and green-subsidy rivalry", c: ["usa", "germany", "france", "india", "china"], sev: 1, d: "EU carbon border tax, US clean-energy subsidies and Chinese overcapacity in solar and batteries." }
    ]
  }
};

// Stable URL slug for each item (used by conflict.html)
window.conflictSlug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
Object.values(window.CONFLICTS).forEach(s => s.items.forEach(item => { item.id = window.conflictSlug(item.t); }));
