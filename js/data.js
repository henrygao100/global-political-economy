// Country data. Stats are approximate, latest-available (~2023) figures compiled from
// World Bank / IMF / SIPRI-style sources. REFRESH BEFORE PUBLISHING (see README).
// Risk scores are an illustrative editorial index, 0 (low risk) to 100 (high risk).
// News items marked sample:true are placeholders until a live feed is connected.

window.GROWTH_YEARS = [2019, 2020, 2021, 2022, 2023];

window.COUNTRIES = [
  {
    id: "china", name: "China", code: "CN", region: "East Asia", capital: "Beijing",
    government: "Single-party state (Communist Party)",
    summary: "The world's second-largest economy and a nuclear-armed permanent UN Security Council member, China is the central manufacturing hub of the global economy and the main strategic rival of the United States.",
    political: "Power is concentrated in the Communist Party of China, with little room for organized opposition. Policy continuity is high, but decision-making is opaque, and leadership consolidation means fewer internal checks on major policy shifts.",
    economy: "Decades of export- and investment-led growth are giving way to a slower, consumption-oriented model. A prolonged property-sector downturn, heavy local-government debt and weak household confidence are the main drags, while advanced manufacturing, EVs and clean-energy equipment are major strengths.",
    stats: { pop: 1409, gdp: 17.8, gdppc: 12600, growth: 5.2, inflation: 0.2, birth: 6.4, life: 78.2, homicide: 0.5, unemp: 5.2, debt: 84, military: 1.7 },
    growth: [6.0, 2.2, 8.4, 3.0, 5.2],
    scores: { political: 55, economic: 55, social: 40, geopolitical: 75 },
    risks: [
      { t: "Taiwan Strait tensions", l: "high", d: "Military pressure around Taiwan creates tail risk for global trade, semiconductors and US-China relations." },
      { t: "Property & local-government debt", l: "high", d: "Developer defaults and hidden local debt weigh on growth and financial stability." },
      { t: "Demographic decline", l: "med", d: "Falling births and a shrinking workforce will pressure growth, pensions and healthcare over decades." },
      { t: "Trade and tech controls", l: "med", d: "Export controls and tariffs are reshaping supply chains and access to advanced chips." }
    ],
    strengths: ["Dominant manufacturing base", "Large domestic market", "Leadership in EVs, batteries and solar"],
    news: [
      { type: "Problem", head: "Property sector slump continues to drag on household wealth", sum: "Housing prices and developer sales remain under pressure, a key constraint on consumer spending.", sample: true },
      { type: "Breakthrough", head: "Chinese firms expand lead in EV and battery exports", sum: "Overseas EV sales keep rising, prompting tariff responses in several markets.", sample: true },
      { type: "Geopolitics", head: "Diplomatic and military signaling around Taiwan and the South China Sea", sum: "Recurring exercises keep regional risk premiums elevated.", sample: true }
    ]
  },
  {
    id: "usa", name: "United States", code: "US", region: "North America", capital: "Washington, D.C.",
    government: "Federal presidential constitutional republic",
    summary: "The world's largest economy and leading military power, the United States anchors the global financial system through the dollar and a network of alliances.",
    political: "A durable constitutional system with strong institutions, but intense partisan polarization, close elections and frequent budget standoffs. Policy can swing sharply between administrations, particularly on trade, immigration and foreign policy.",
    economy: "Resilient and innovation-driven, led by technology, services and energy. Strengths include deep capital markets and productivity growth; concerns include a large federal deficit, rising interest costs and affordability pressures.",
    stats: { pop: 335, gdp: 27.7, gdppc: 82700, growth: 2.9, inflation: 4.1, birth: 10.7, life: 78.4, homicide: 5.7, unemp: 3.6, debt: 120, military: 3.4 },
    growth: [2.3, -2.8, 5.9, 1.9, 2.9],
    scores: { political: 45, economic: 30, social: 45, geopolitical: 40 },
    risks: [
      { t: "Political polarization", l: "high", d: "Deep partisan divides raise the risk of policy volatility, shutdowns and contested institutions." },
      { t: "Federal debt and deficits", l: "med", d: "Debt above 100% of GDP and rising interest costs limit fiscal flexibility." },
      { t: "Trade policy volatility", l: "med", d: "Tariff changes ripple through supply chains and allied relationships." },
      { t: "Gun violence and social strain", l: "med", d: "Homicide rates are far above other wealthy democracies." }
    ],
    strengths: ["Deep capital markets and reserve currency", "Technology and AI leadership", "Energy self-sufficiency"],
    news: [
      { type: "Economy", head: "Debate over deficits, tariffs and interest rates shapes outlook", sum: "Markets weigh fiscal pressure against resilient consumer spending.", sample: true },
      { type: "Breakthrough", head: "AI investment boom drives corporate capex and productivity hopes", sum: "Data-center and chip spending is a major growth driver.", sample: true },
      { type: "Politics", head: "Partisan standoffs continue over spending and immigration", sum: "Legislative gridlock keeps policy uncertainty elevated.", sample: true }
    ]
  },
  {
    id: "russia", name: "Russia", code: "RU", region: "Eastern Europe / North Asia", capital: "Moscow",
    government: "Federal semi-presidential republic (authoritarian)",
    summary: "The world's largest country by area and a nuclear superpower, Russia is a major energy and commodity exporter whose 2022 full-scale invasion of Ukraine remains the defining factor in its politics, economy and foreign relations.",
    political: "Power is highly centralized around the presidency, with restricted media, suppressed opposition and wartime legal controls. Succession and elite stability are opaque and hard to forecast.",
    economy: "A war economy: heavy military spending and import substitution have supported headline growth despite sweeping Western sanctions, but at the cost of high inflation, high interest rates, labor shortages and reduced access to Western technology and capital.",
    stats: { pop: 143.8, gdp: 2.0, gdppc: 14000, growth: 3.6, inflation: 5.9, birth: 8.7, life: 73.2, homicide: 6.0, unemp: 3.2, debt: 20, military: 5.9 },
    growth: [2.2, -2.7, 5.9, -1.2, 3.6],
    scores: { political: 80, economic: 75, social: 65, geopolitical: 95 },
    risks: [
      { t: "War in Ukraine", l: "high", d: "The ongoing conflict drives casualties, sanctions exposure and the risk of wider escalation with NATO." },
      { t: "Sanctions and isolation", l: "high", d: "Limits on finance, technology and energy markets constrain long-term growth." },
      { t: "Overheating war economy", l: "high", d: "Inflation, labor shortages and a heavy defense share distort the economy." },
      { t: "Opaque succession", l: "med", d: "Highly personalized power makes regime stability hard to assess." }
    ],
    strengths: ["Vast energy and mineral resources", "Low public debt", "Nuclear deterrent"],
    news: [
      { type: "Geopolitics", head: "War in Ukraine and sanctions regime continue to define outlook", sum: "Negotiations, front-line developments and sanctions changes drive risk assessments.", sample: true },
      { type: "Economy", head: "High interest rates and labor shortages strain civilian economy", sum: "Defense spending props up output while other sectors slow.", sample: true },
      { type: "Problem", head: "Demographic decline deepens amid war losses and emigration", sum: "Population and workforce shrinkage is a long-term structural problem.", sample: true }
    ]
  },
  {
    id: "japan", name: "Japan", code: "JP", region: "East Asia", capital: "Tokyo",
    government: "Unitary parliamentary constitutional monarchy",
    summary: "The world's fourth-largest economy, Japan is a stable democracy and US treaty ally with world-leading technology, an aging population and growing security concerns in its neighborhood.",
    political: "Highly stable and consensus-driven, historically dominated by the Liberal Democratic Party. Leadership turnover is frequent but policy continuity is strong. Defense policy has shifted toward higher spending and closer alliances.",
    economy: "Emerging from decades of deflation, with rising wages and a weak yen supporting exporters. The central challenge is a shrinking, aging workforce and the highest public debt ratio among major economies.",
    stats: { pop: 124.5, gdp: 4.2, gdppc: 33800, growth: 1.9, inflation: 3.3, birth: 5.8, life: 84.1, homicide: 0.2, unemp: 2.6, debt: 255, military: 1.2 },
    growth: [-0.4, -4.2, 2.7, 1.0, 1.9],
    scores: { political: 20, economic: 40, social: 15, geopolitical: 40 },
    risks: [
      { t: "Aging and shrinking population", l: "high", d: "Fewer workers and rising healthcare and pension costs weigh on growth." },
      { t: "Public debt", l: "med", d: "Debt around 255% of GDP leaves little room as interest rates rise." },
      { t: "Regional security", l: "med", d: "North Korean missiles and China-Taiwan tensions are direct security concerns." },
      { t: "Natural disasters", l: "med", d: "Earthquakes and typhoons periodically disrupt supply chains." }
    ],
    strengths: ["Technology and manufacturing excellence", "Very low crime", "Strong institutions and US alliance"],
    news: [
      { type: "Economy", head: "Wage growth and Bank of Japan policy shifts watched closely", sum: "The end of ultra-low rates reshapes currency and debt dynamics.", sample: true },
      { type: "Problem", head: "Record-low births intensify labor shortage", sum: "Policymakers weigh immigration and automation responses.", sample: true },
      { type: "Geopolitics", head: "Defense buildup and regional alliances expand", sum: "Japan continues to raise defense spending toward 2% of GDP.", sample: true }
    ]
  },
  {
    id: "france", name: "France", code: "FR", region: "Western Europe", capital: "Paris",
    government: "Unitary semi-presidential republic",
    summary: "A nuclear-armed UN Security Council member and a core EU power, France combines a large, diversified economy with a strong state role and a history of intense social protest.",
    political: "A powerful presidency, but a fragmented National Assembly has made governing majorities hard to assemble, producing government instability and budget fights. Far-right and far-left parties have gained ground.",
    economy: "Diversified, with strengths in aerospace, luxury, energy (largely nuclear) and tourism. Persistent budget deficits, high public spending and elevated debt have drawn rating-agency and market scrutiny.",
    stats: { pop: 68.2, gdp: 3.0, gdppc: 44400, growth: 0.9, inflation: 5.7, birth: 9.9, life: 83.0, homicide: 1.1, unemp: 7.3, debt: 110, military: 2.0 },
    growth: [1.8, -7.5, 6.4, 2.5, 0.9],
    scores: { political: 45, economic: 40, social: 40, geopolitical: 25 },
    risks: [
      { t: "Parliamentary fragmentation", l: "high", d: "No stable majority raises the odds of government collapse and delayed reforms." },
      { t: "Deficit and debt", l: "med", d: "Large deficits and borrowing costs pressure the budget and EU fiscal rules." },
      { t: "Social unrest", l: "med", d: "Pension, tax and cost-of-living disputes regularly trigger strikes and protests." },
      { t: "Integration and security", l: "med", d: "Terrorism risk and urban tensions remain ongoing policy concerns." }
    ],
    strengths: ["Low-carbon nuclear power", "Strong aerospace and luxury sectors", "EU leadership role"],
    news: [
      { type: "Politics", head: "Budget negotiations test fragile governing coalition", sum: "Failure to pass a budget can topple governments.", sample: true },
      { type: "Economy", head: "Rating agencies and bond markets watch the deficit trajectory", sum: "Spreads over German bonds are a barometer of confidence.", sample: true },
      { type: "Problem", head: "Strikes and protests over reforms", sum: "Labor and farmer movements remain politically potent.", sample: true }
    ]
  },
  {
    id: "india", name: "India", code: "IN", region: "South Asia", capital: "New Delhi",
    government: "Federal parliamentary constitutional republic",
    summary: "The world's most populous country and fastest-growing major economy, India is the largest democracy and an increasingly central player balancing relations with the US, Russia and China.",
    political: "A vibrant, competitive democracy with strong state governments and a dominant national party. Concerns include religious polarization, pressure on press freedom and periodic communal violence.",
    economy: "Growing rapidly on services, digital public infrastructure and rising manufacturing, supported by a young population. Challenges include job creation, informal employment, infrastructure gaps and uneven regional development.",
    stats: { pop: 1428, gdp: 3.6, gdppc: 2480, growth: 8.2, inflation: 5.4, birth: 16.4, life: 72.0, homicide: 2.1, unemp: 4.2, debt: 82, military: 2.4 },
    growth: [3.9, -5.8, 9.7, 7.0, 8.2],
    scores: { political: 45, economic: 35, social: 55, geopolitical: 60 },
    risks: [
      { t: "India-Pakistan and China border tensions", l: "high", d: "Nuclear-armed neighbors and unresolved borders can escalate quickly." },
      { t: "Jobs for a young workforce", l: "high", d: "Millions enter the labor market yearly; formal job creation lags." },
      { t: "Communal and social tensions", l: "med", d: "Religious polarization and caste conflict can trigger unrest." },
      { t: "Climate and water stress", l: "med", d: "Heat waves, floods and groundwater depletion threaten agriculture and cities." }
    ],
    strengths: ["Demographic dividend", "Fast-growing digital economy", "Strategic position between blocs"],
    news: [
      { type: "Economy", head: "India remains among the fastest-growing large economies", sum: "Infrastructure spending and services exports drive expansion.", sample: true },
      { type: "Breakthrough", head: "Digital payments and space program milestones", sum: "UPI scale and ISRO missions boost global profile.", sample: true },
      { type: "Problem", head: "Heat waves and air pollution strain cities", sum: "Climate adaptation is a growing policy priority.", sample: true }
    ]
  },
  {
    id: "uk", name: "United Kingdom", code: "GB", region: "Western Europe", capital: "London",
    government: "Unitary parliamentary constitutional monarchy",
    summary: "A nuclear-armed UN Security Council member with a major financial center in London, the UK has been recalibrating its economic and strategic position since leaving the European Union in 2020.",
    political: "Stable institutions and a clear parliamentary system, though recent years saw rapid leadership turnover. Devolution questions, especially Scottish independence, persist, and smaller parties are reshaping the political landscape.",
    economy: "A services-heavy economy with strengths in finance, professional services and life sciences. Growth has been sluggish, productivity weak, and public services and living standards under strain.",
    stats: { pop: 68.3, gdp: 3.3, gdppc: 48900, growth: 0.1, inflation: 7.3, birth: 9.6, life: 81.0, homicide: 1.0, unemp: 4.0, debt: 101, military: 2.3 },
    growth: [1.6, -10.3, 8.6, 4.8, 0.1],
    scores: { political: 30, economic: 40, social: 25, geopolitical: 25 },
    risks: [
      { t: "Low productivity growth", l: "med", d: "Weak investment and productivity limit wage growth and the tax base." },
      { t: "Post-Brexit trade friction", l: "med", d: "Trade barriers with the EU continue to weigh on exports and investment." },
      { t: "Strained public services", l: "med", d: "NHS waiting lists and housing costs are major political pressure points." },
      { t: "Constitutional questions", l: "low", d: "Scottish independence and Northern Ireland arrangements remain unresolved." }
    ],
    strengths: ["Global financial center", "World-class universities and life sciences", "Strong rule of law"],
    news: [
      { type: "Economy", head: "Growth, inflation and Bank of England decisions in focus", sum: "Interest rate path shapes mortgages and government borrowing.", sample: true },
      { type: "Problem", head: "NHS waiting times and housing affordability", sum: "Public services remain a central political issue.", sample: true },
      { type: "Geopolitics", head: "Defense spending and Ukraine support", sum: "The UK is a leading European military supporter of Kyiv.", sample: true }
    ]
  },
  {
    id: "brazil", name: "Brazil", code: "BR", region: "South America", capital: "Brasília",
    government: "Federal presidential constitutional republic",
    summary: "Latin America's largest economy and a global agricultural, mining and energy powerhouse, Brazil holds much of the Amazon and a leading voice among emerging markets.",
    political: "A vigorous democracy with a fragmented Congress that forces coalition bargaining. Political polarization is sharp, and institutions were tested by the contested 2022 election aftermath and the January 2023 riots.",
    economy: "Commodity-driven (soy, iron ore, oil, beef) with a large domestic market. Chronic issues include high real interest rates, fiscal sustainability concerns, a complex tax system and inequality.",
    stats: { pop: 211, gdp: 2.2, gdppc: 10300, growth: 2.9, inflation: 4.6, birth: 12.0, life: 75.5, homicide: 21.0, unemp: 7.8, debt: 85, military: 1.1 },
    growth: [1.2, -3.3, 4.8, 3.0, 2.9],
    scores: { political: 50, economic: 50, social: 65, geopolitical: 25 },
    risks: [
      { t: "Violent crime and organized gangs", l: "high", d: "High homicide rates and powerful criminal factions affect daily life and investment." },
      { t: "Fiscal sustainability", l: "med", d: "Rising public debt and spending rigidity keep interest rates high." },
      { t: "Political polarization", l: "med", d: "Divisions between left and right create policy uncertainty." },
      { t: "Amazon deforestation", l: "med", d: "Environmental policy has major implications for climate and trade deals." }
    ],
    strengths: ["Agricultural and mineral wealth", "Clean electricity mix", "Large consumer market"],
    news: [
      { type: "Economy", head: "Central bank rate decisions and fiscal framework in focus", sum: "Investors watch spending rules and inflation expectations.", sample: true },
      { type: "Problem", head: "Deforestation, wildfires and drought in the Amazon", sum: "Climate extremes are affecting rivers, farming and energy.", sample: true },
      { type: "Breakthrough", head: "Record harvests and growing biofuel output", sum: "Brazil strengthens its role in global food and green energy.", sample: true }
    ]
  },
  {
    id: "nigeria", name: "Nigeria", code: "NG", region: "West Africa", capital: "Abuja",
    government: "Federal presidential republic",
    summary: "Africa's most populous country and one of its largest economies, Nigeria is a major oil producer with a young, fast-growing population and a vibrant tech and entertainment sector.",
    political: "A multi-party democracy since 1999 with competitive elections, but weak state capacity, corruption and regional divides between the north and south. Federal-state dynamics and ethnic and religious balance shape politics.",
    economy: "Heavily dependent on oil revenue. Recent reforms, including removing fuel subsidies and unifying the exchange rate, have been painful: the naira has fallen sharply and inflation has surged, squeezing households, while reforms aim to rebuild investor confidence.",
    stats: { pop: 223.8, gdp: 0.36, gdppc: 1620, growth: 2.9, inflation: 24.7, birth: 37.0, life: 54.6, homicide: 22.0, unemp: 4.1, debt: 40, military: 0.6 },
    growth: [2.2, -1.8, 3.6, 3.3, 2.9],
    scores: { political: 75, economic: 75, social: 80, geopolitical: 45 },
    risks: [
      { t: "Insecurity", l: "high", d: "Jihadist insurgency in the northeast, banditry in the northwest and kidnappings elsewhere." },
      { t: "Inflation and currency weakness", l: "high", d: "Naira devaluation and subsidy removal have sharply raised living costs." },
      { t: "Oil dependence and theft", l: "med", d: "Pipeline theft and underinvestment limit output and revenue." },
      { t: "Poverty and unemployment", l: "high", d: "A rapidly growing youth population needs jobs the economy is not yet creating." }
    ],
    strengths: ["Large young population and market", "Oil and gas reserves", "Dynamic fintech and creative industries"],
    news: [
      { type: "Economy", head: "Reform program and naira stability watched by investors", sum: "Inflation and food prices remain the main household concern.", sample: true },
      { type: "Problem", head: "Armed groups and kidnappings in the north and northwest", sum: "Insecurity disrupts farming and local economies.", sample: true },
      { type: "Breakthrough", head: "Fintech and startup ecosystem keeps attracting capital", sum: "Lagos remains one of Africa's top tech hubs.", sample: true }
    ]
  },
  {
    id: "germany", name: "Germany", code: "DE", region: "Western Europe", capital: "Berlin",
    government: "Federal parliamentary republic",
    summary: "Europe's largest economy and the EU's political and industrial anchor, Germany is an export-driven manufacturing power now adjusting to higher energy costs and a changing security environment.",
    political: "Very stable institutions and a tradition of coalition government. The rise of the far-right AfD and fragmented coalitions have complicated governing, and Germany has reversed decades of defense restraint.",
    economy: "Industrial and export-oriented (autos, machinery, chemicals). It has stagnated recently, hit by the loss of cheap Russian gas, weak Chinese demand, an aging workforce and heavy bureaucracy and underinvestment.",
    stats: { pop: 84.5, gdp: 4.5, gdppc: 52800, growth: -0.3, inflation: 6.0, birth: 8.2, life: 81.2, homicide: 0.8, unemp: 3.1, debt: 64, military: 1.5 },
    growth: [1.1, -3.7, 3.2, 1.8, -0.3],
    scores: { political: 25, economic: 40, social: 20, geopolitical: 25 },
    risks: [
      { t: "Industrial competitiveness", l: "high", d: "High energy costs and Chinese competition threaten autos, chemicals and machinery." },
      { t: "Energy transition", l: "med", d: "Phasing out nuclear and coal while scaling renewables raises cost and reliability questions." },
      { t: "Rise of populist parties", l: "med", d: "Far-right gains complicate coalition building." },
      { t: "Aging workforce", l: "med", d: "Labor shortages and pension costs will grow." }
    ],
    strengths: ["Skilled manufacturing and Mittelstand", "Low public debt", "Strong EU influence"],
    news: [
      { type: "Economy", head: "Industrial output and export orders under pressure", sum: "Economists debate investment and deregulation to restore growth.", sample: true },
      { type: "Politics", head: "Coalition negotiations and fiscal rules debate", sum: "The debt brake is a central political fault line.", sample: true },
      { type: "Geopolitics", head: "Rearmament and support for Ukraine", sum: "Defense spending is rising from historically low levels.", sample: true }
    ]
  }
];

window.STAT_DEFS = [
  { k: "pop", label: "Population", unit: "M", fmt: v => v >= 1000 ? (v / 1000).toFixed(2) + " B" : (v >= 10 ? v.toFixed(1) : v.toFixed(2)) + " M" },
  { k: "gdp", label: "GDP (nominal)", unit: "$T", fmt: v => v >= 1 ? "$" + v.toFixed(2) + " T" : "$" + (v * 1000).toFixed(v >= 0.1 ? 0 : 1) + " B" },
  { k: "gdppc", label: "GDP per capita", unit: "$", fmt: v => "$" + v.toLocaleString() },
  { k: "growth", label: "GDP growth", unit: "%", fmt: v => v + "%", goodHigh: true },
  { k: "inflation", label: "Inflation", unit: "%", fmt: v => v + "%", goodHigh: false },
  { k: "unemp", label: "Unemployment", unit: "%", fmt: v => v + "%", goodHigh: false },
  { k: "birth", label: "Birth rate", unit: "per 1,000", fmt: v => v + " /1k" },
  { k: "life", label: "Life expectancy", unit: "yrs", fmt: v => v + " yrs", goodHigh: true },
  { k: "homicide", label: "Homicide rate", unit: "per 100k", fmt: v => v + " /100k", goodHigh: false },
  { k: "debt", label: "Gov. debt", unit: "% GDP", fmt: v => v + "% GDP", goodHigh: false },
  { k: "military", label: "Military spending", unit: "% GDP", fmt: v => v + "% GDP" }
];
