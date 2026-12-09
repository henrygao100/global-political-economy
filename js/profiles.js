// Detailed country profiles: major parties, company-level strengths, and expanded risk notes.
// Hand-compiled from background knowledge. Figures are approximate (mostly 2023-2024) and the party
// landscape changes with elections, so verify before publishing. riskMore[i] expands COUNTRIES[].risks[i].
window.PROFILES = {
  china: {
    partiesNote: "One-party state: the Communist Party holds all real power. Eight small parties exist but operate under Party leadership and do not compete for power.",
    parties: [
      { n: "Communist Party of China (CPC)", s: "Ruling · ~99 million members", a: "Maintain Party leadership over state, military and economy; \"socialism with Chinese characteristics\"; national rejuvenation and reunification with Taiwan; technological self-reliance; \"common prosperity\" and a larger role for state-guided industrial policy." },
      { n: "Eight \"democratic parties\" (e.g. Revolutionary Committee of the Kuomintang)", s: "Advisory only", a: "Participate in consultative bodies such as the CPPCC; must accept CPC leadership and do not offer an alternative government." }
    ],
    companies: [
      { n: "BYD", d: "World's largest EV/plug-in hybrid seller, ~4.3 million vehicles in 2024; also a top battery maker." },
      { n: "CATL", d: "Largest EV battery maker, roughly a third of the global market." },
      { n: "Huawei", d: "Telecom equipment and smartphones; revenue ~US$120 billion (2024)." },
      { n: "Tencent / Alibaba", d: "Internet giants with ~US$85-140 billion annual revenue each (WeChat, gaming, e-commerce, cloud)." },
      { n: "Manufacturing base", d: "About 30% of global manufacturing output and >80% of the world's solar module supply chain." },
      { n: "Trade surplus", d: "Goods trade surplus of roughly US$1 trillion in 2024; foreign-exchange reserves ~US$3.3 trillion." }
    ],
    riskMore: [
      "Beijing claims Taiwan and refuses to rule out force. About 20% of world trade passes through the Taiwan Strait, and Taiwan's TSMC makes the majority of the world's most advanced chips. Watch: PLA exercise tempo, US arms sales, blockade scenarios, shipping insurance rates.",
      "Property once made up ~25% of economic activity. Developers such as Evergrande and Country Garden defaulted; new-home prices have fallen for years. Local-government financing vehicles hold an estimated US$8-11 trillion of debt (IMF estimates vary). Watch: home sales, land-sale revenue, bank non-performing loans, central-government bailouts.",
      "Population peaked in 2021 and is falling; births ~9 million in 2023 versus ~17.9 million in 2016. The working-age population is shrinking and the share over 60 is above 20%. Watch: pension fund deficits, retirement-age reform, youth unemployment.",
      "US tariffs and export controls target advanced chips, AI hardware and chipmaking tools; China has responded with limits on rare earths, gallium and germanium. The EU and others have added tariffs on Chinese EVs. Watch: tariff rates, entity-list additions, rare-earth license approvals."
    ]
  },
  usa: {
    partiesNote: "Two-party system. Third parties rarely win federal seats.",
    parties: [
      { n: "Republican Party", s: "Center-right / right", a: "Lower taxes, deregulation, expanded fossil-fuel production, stricter border and immigration enforcement, tariffs to protect domestic industry, a larger military, and socially conservative judicial appointments." },
      { n: "Democratic Party", s: "Center-left", a: "Protect and expand health coverage (ACA, Medicare), abortion-rights protections, clean-energy investment and climate policy, higher taxes on high earners and corporations, labor-union support, and support for traditional alliances." }
    ],
    companies: [
      { n: "Apple", d: "~US$391 billion revenue (FY2024); market capitalization above US$3 trillion." },
      { n: "Microsoft / Alphabet / Amazon", d: "Cloud and AI leaders: revenues of roughly US$245B, US$350B and US$638B (2024)." },
      { n: "Nvidia", d: "Dominant AI chip supplier; data-center revenue drove ~US$130 billion total revenue in FY2025." },
      { n: "ExxonMobil / Chevron", d: "US is the world's largest oil and gas producer (~13 million barrels/day of crude in 2024)." },
      { n: "Lockheed Martin / RTX / Boeing", d: "Defense and aerospace; US military spending ~US$900 billion, about 40% of world total." },
      { n: "Dollar and capital markets", d: "The dollar is ~58% of global reserves; US stocks are roughly 40-45% of world equity market value." }
    ],
    riskMore: [
      "Elections are close and trust in institutions is low. Government shutdowns, debt-ceiling standoffs and swings in trade, immigration and foreign policy between administrations raise policy uncertainty. Watch: congressional margins, court rulings on executive power, shutdown deadlines.",
      "Federal debt held by the public is ~100% of GDP (~120% including intragovernmental), with annual deficits near 6-7% of GDP. Net interest costs now exceed US$800 billion a year, more than defense. Watch: Treasury auction demand, 10-year yield, rating-agency actions.",
      "Tariff levels and exemptions change frequently, affecting import prices, supplier decisions and allied relations; trading partners may retaliate. Watch: effective tariff rate, court challenges, new bilateral deals, retaliation lists.",
      "The homicide rate (~5.7 per 100,000) is several times that of Western Europe; firearms are involved in most killings. Political violence and polarization also affect election administration. Watch: city-level crime trends, major court decisions on gun laws."
    ]
  },
  russia: {
    partiesNote: "Dominant-party system. Opposition parties in the Duma generally support the Kremlin on major questions; genuine opposition is banned or exiled.",
    parties: [
      { n: "United Russia", s: "Ruling · supermajority in the Duma", a: "Support for the presidency and its war aims; state-led economy; \"traditional values\"; sovereignty and import substitution; military strength." },
      { n: "Communist Party (KPRF)", s: "Left-nationalist · \"systemic\" opposition", a: "Nationalization of strategic industries, higher social spending and pensions, nostalgia for Soviet achievements; backs the war." },
      { n: "LDPR", s: "Nationalist-populist", a: "Russian nationalism, assertive foreign policy, populist social promises." },
      { n: "A Just Russia and New People", s: "Minor parties", a: "Social-democratic (A Just Russia) and pro-business, liberal-leaning (New People) platforms that stay within Kremlin limits." }
    ],
    companies: [
      { n: "Gazprom / Novatek", d: "Natural gas: Russia holds ~20% of the world's proven gas reserves; exports to Europe have fallen sharply since 2022." },
      { n: "Rosneft / Lukoil", d: "Oil: Russia produces ~9-10 million barrels/day, among the top three producers worldwide." },
      { n: "Rosatom", d: "State nuclear firm; builds reactors abroad and controls roughly 40% of global uranium enrichment capacity." },
      { n: "Sberbank", d: "Largest bank by assets; also a major tech and AI player domestically." },
      { n: "Agriculture", d: "World's largest wheat exporter (~40+ million tonnes a year) and a major fertilizer supplier." },
      { n: "Public finances", d: "Government debt only ~20% of GDP, but sanctions froze about US$300 billion of central-bank assets abroad." }
    ],
    riskMore: [
      "Estimated casualties on both sides run into the hundreds of thousands. Risks include escalation involving NATO members, strikes on energy infrastructure, and nuclear rhetoric. Watch: ceasefire talks, front-line changes, drone and missile strikes on refineries and ports.",
      "Sanctions cover the central bank, major banks, oil price caps, and export controls on dual-use technology. Russia redirects exports to India and China at discounts and relies on a \"shadow fleet\" of tankers. Watch: Urals discount, new sanction packages, secondary sanctions on buyers.",
      "Defense and security spending is a large share of the budget (military ~6-7% of GDP). The central bank policy rate has been very high (above 15% for long stretches), unemployment is ~3%, and civilian sectors face labor shortages. Watch: key rate, inflation, budget deficit, bank lending quality.",
      "Power is personalized and elite succession is untested. Opposition leaders are jailed, dead or in exile. Watch: elite reshuffles, security-service purges, protest signals in regions."
    ]
  },
  japan: {
    partiesNote: "Multi-party democracy dominated for most of the postwar era by the LDP. Coalition arrangements shift between elections, so check the current government.",
    parties: [
      { n: "Liberal Democratic Party (LDP)", s: "Center-right · governed almost continuously since 1955", a: "Pro-business growth policy, US-Japan alliance, higher defense spending, economic security, and (long term) revising the pacifist constitution." },
      { n: "Constitutional Democratic Party (CDP)", s: "Center-left · main opposition", a: "Social welfare, wage and household-income support, protecting the pacifist constitution, gender equality, anti-corruption reform." },
      { n: "Nippon Ishin (Japan Innovation Party)", s: "Reformist right", a: "Deregulation, administrative and tax reform, decentralization, social-insurance reform." },
      { n: "Komeito", s: "Centrist, Buddhist-backed", a: "Welfare, family and education support, cautious on security policy." },
      { n: "Democratic Party for the People; Japanese Communist Party", s: "Smaller parties", a: "Take-home pay and tax cuts (DPP); left-wing opposition to defense expansion and for social spending (JCP)." }
    ],
    companies: [
      { n: "Toyota", d: "World's largest automaker by volume, ~10.8 million vehicles in 2024; revenue ~US$300 billion." },
      { n: "Sony / Nintendo", d: "Entertainment and image sensors; Sony revenue ~US$85 billion." },
      { n: "Tokyo Electron / Shin-Etsu / Advantest", d: "Critical chip equipment and silicon wafer suppliers to every major chipmaker." },
      { n: "SoftBank / Keyence / Hitachi", d: "Technology investing, factory automation and heavy electrical systems." },
      { n: "Net foreign assets", d: "World's largest net creditor, about US$3.3 trillion; roughly US$1.1 trillion in US Treasuries." },
      { n: "Low crime and high productivity", d: "Homicide rate ~0.2 per 100,000 and life expectancy among the world's highest (~84)." }
    ],
    riskMore: [
      "About 29-30% of the population is over 65, and births fell to ~730,000 in 2023, a record low. The workforce shrinks every year, pushing up care and pension costs. Watch: immigration policy, labor-force participation of women and seniors, automation adoption.",
      "Government debt is ~255% of GDP, the highest among large economies, held largely domestically. Rising rates raise interest costs sharply. Watch: 10-year JGB yield, the Bank of Japan's rate path, rating outlooks, the yen.",
      "Japan sits near China, Taiwan and North Korea and hosts major US bases. Defense spending is rising toward 2% of GDP. Watch: Chinese military activity near the Senkaku Islands and Taiwan, North Korean missile launches.",
      "Japan sits on four tectonic plates; the 2011 quake and tsunami caused ~US$200 billion in damage, and a major Nankai Trough earthquake is expected eventually. Watch: seismic alerts, supply-chain concentration, nuclear-plant restarts."
    ]
  },
  france: {
    partiesNote: "The 2024 snap election produced three roughly equal blocs and no majority, so governments are fragile. Party strength shifts quickly.",
    parties: [
      { n: "National Rally (RN)", s: "Right-wing populist · largest single party in the Assembly", a: "Tighter immigration limits and \"national preference\", tougher law-and-order, cost-of-living relief, skepticism toward EU integration and some free-trade policies." },
      { n: "Renaissance (and allies)", s: "Centrist · president's party", a: "Pro-EU, pro-business reforms: labor-market flexibility, pension reform, tax cuts on business, support for Ukraine and European defense." },
      { n: "La France Insoumise (LFI)", s: "Left-populist · New Popular Front bloc", a: "Higher minimum wage, retirement at 60, wealth taxes, price controls, a more confrontational stance toward EU fiscal rules." },
      { n: "Socialist Party", s: "Center-left", a: "Social protection, public services, taxing high earners, pro-EU, ecological transition." },
      { n: "Les Républicains", s: "Traditional center-right", a: "Fiscal discipline, lower spending, stricter immigration, business-friendly taxation." }
    ],
    companies: [
      { n: "LVMH / Hermès / Kering", d: "Luxury leaders: LVMH revenue ~€84 billion (2024)." },
      { n: "TotalEnergies", d: "Oil, gas and power major with ~€200+ billion revenue." },
      { n: "Airbus", d: "Delivered ~766 commercial aircraft in 2024; revenue ~€69 billion." },
      { n: "EDF and nuclear", d: "Nuclear provides roughly two-thirds of electricity (~65-70%), making France a net power exporter with low-carbon power." },
      { n: "L'Oréal / Sanofi / Safran / Schneider Electric", d: "Cosmetics (~€43 billion), pharma, jet engines and electrical equipment." },
      { n: "Tourism", d: "Most-visited country in the world, about 100 million international arrivals in 2024." }
    ],
    riskMore: [
      "The National Assembly has three similarly sized blocs and none close to a majority, so governments rely on fragile deals and can fall on budget votes (a no-confidence vote has already toppled a prime minister). Watch: censure motions, dissolution and early-election odds.",
      "The deficit is ~5-6% of GDP against the EU's 3% limit, and public debt is ~110% of GDP. French bond yields have at times traded above some Southern European peers. Watch: OAT-Bund spread, credit-rating decisions, budget passage.",
      "Pension, tax and cost-of-living reforms have repeatedly triggered strikes and mass protests, including the 2018-19 Yellow Vests and 2023 pension protests; riots followed the 2023 police shooting in Nanterre. Watch: union strike calls, farmer blockades, transport disruption.",
      "France has faced major terrorist attacks since 2015 and has high security deployment. Social tensions in suburbs and debate over integration remain political flashpoints. Watch: threat levels, major events (large gatherings), political reaction."
    ]
  },
  india: {
    partiesNote: "Large multi-party democracy. Two national coalitions plus strong regional parties that control many states.",
    parties: [
      { n: "Bharatiya Janata Party (BJP)", s: "Ruling · leads the NDA coalition", a: "Hindu nationalism (Hindutva), infrastructure and manufacturing push (\"Make in India\"), digital public infrastructure, welfare transfers, strong national security and a uniform civil code." },
      { n: "Indian National Congress", s: "Center / center-left · leads the INDIA bloc", a: "Secularism, welfare guarantees and rural support, caste census and reservations, defense of federalism and institutions." },
      { n: "Regional parties (TMC, DMK, SP, AAP, TDP and others)", s: "State-level power", a: "Region-specific interests: state autonomy, language and identity, local welfare schemes. Several support or oppose the national government depending on the issue." }
    ],
    companies: [
      { n: "Reliance Industries", d: "Energy, retail and telecom (Jio) conglomerate with ~US$115 billion revenue." },
      { n: "Tata Group (TCS, Tata Motors/JLR, Tata Steel)", d: "TCS revenue ~US$29 billion; group spans IT, autos, steel and power." },
      { n: "Infosys / Wipro / HCL", d: "IT services exports of roughly US$250 billion a year (including business services) make India a global back office." },
      { n: "HDFC Bank / SBI", d: "Large lenders in one of the world's fastest-growing credit markets." },
      { n: "UPI payments", d: "Over 18 billion transactions per month, around half of the world's real-time payment volume." },
      { n: "Pharma", d: "Supplies about 20% of global generic drug volume; Serum Institute is the largest vaccine maker by doses." }
    ],
    riskMore: [
      "India and Pakistan have fought four wars and are both nuclear-armed, with periodic crises over Kashmir and terror attacks. The China border has seen deadly clashes (2020 Galwan) and unresolved claims. Watch: terror attacks, LoC incidents, border patrol agreements.",
      "India adds ~10-12 million people to the working-age pool each year, but formal job creation lags, and a large share of workers are in low-productivity informal work or agriculture. Youth unemployment is high among graduates. Watch: PLFS jobs data, manufacturing employment, state recruitment exams.",
      "Religious polarization, caste conflicts and episodic communal riots test social peace, and critics cite pressure on press freedom and civil society. Watch: communal violence, elections in key states, court rulings on citizenship and minority rights.",
      "Severe heat waves, floods and glacier melt affect agriculture and cities; groundwater in northern India is depleting fast and Delhi air quality regularly reaches hazardous levels. Watch: monsoon performance, wheat and rice output, export bans."
    ]
  },
  uk: {
    partiesNote: "Parliamentary democracy with a first-past-the-post system. Polling suggests a more fragmented multi-party landscape than in the past.",
    parties: [
      { n: "Labour Party", s: "Center-left · governing party since July 2024", a: "Rebuild public services (NHS), economic growth via investment and planning reform, more housing, clean-energy transition, closer EU trade ties without rejoining, strong NATO commitment." },
      { n: "Conservative Party", s: "Center-right · main opposition", a: "Lower taxes and smaller state, tighter immigration control, defense spending, and market-led growth." },
      { n: "Reform UK", s: "Right-wing populist · rising in polls", a: "Sharply lower immigration, tax cuts, scrapping net-zero policies, skepticism toward established institutions." },
      { n: "Liberal Democrats and Greens", s: "Centrist and green parties", a: "Closer ties with Europe, health and social care funding (Lib Dems); strong climate action and wealth taxes (Greens)." },
      { n: "Scottish National Party (SNP)", s: "Governs Scotland", a: "Scottish independence, social-democratic policy and rejoining the EU as an independent state." }
    ],
    companies: [
      { n: "Shell / BP", d: "Energy majors; Shell revenue ~US$284 billion (2024)." },
      { n: "HSBC / Barclays / Lloyds", d: "Global banks; the City of London is the largest foreign-exchange trading hub (~38% of global turnover)." },
      { n: "AstraZeneca / GSK", d: "Pharma; AstraZeneca revenue ~US$54 billion." },
      { n: "Rolls-Royce / BAE Systems", d: "Jet engines and defense; BAE revenue ~£28 billion." },
      { n: "Unilever / Diageo", d: "Consumer-goods exporters with global brand portfolios." },
      { n: "Services economy", d: "Financial and professional services are about 9% of GDP; the UK has several of the world's top universities (Oxford, Cambridge, Imperial)." }
    ],
    riskMore: [
      "Output per hour has grown slowly since the 2008 financial crisis and sits below that of the US, Germany and France. Low productivity limits wage growth and the tax base. Watch: business investment, quarterly GDP, real wage growth.",
      "Leaving the EU's single market and customs union added trade barriers; the OBR estimates a long-run hit to productivity. Watch: goods exports to the EU, any new UK-EU trade agreements, Northern Ireland arrangements.",
      "NHS waiting lists reached ~7 million treatments; housing is among Europe's least affordable; the budget has little room because debt is ~100% of GDP and gilt yields rose. Watch: waiting-list data, gilt yields, tax and spending announcements.",
      "Scottish independence and the status of Northern Ireland are unresolved, and the Scottish government wants another referendum. Watch: polling, court rulings on referendums, elections in Scotland and Wales."
    ]
  },
  brazil: {
    partiesNote: "Highly fragmented multi-party system (20+ parties in Congress). Presidents must bargain with a large center-right bloc known as the \"centrão\".",
    parties: [
      { n: "Workers' Party (PT)", s: "Left · governing party", a: "Social programs (e.g. Bolsa Família), higher minimum wage, a strong role for the state in the economy, Amazon protection, and an independent foreign policy within BRICS." },
      { n: "Liberal Party (PL)", s: "Right · led by the Bolsonaro movement", a: "Conservative social values, agribusiness and gun-rights support, lower taxes and less regulation, tough-on-crime policy." },
      { n: "Centrão (PP, União Brasil, MDB, PSD, Republicanos)", s: "Pragmatic center-right bloc", a: "Few fixed ideological goals; they trade support for ministries and budget funds, so they decide whether presidents can pass laws." }
    ],
    companies: [
      { n: "Petrobras", d: "State oil company producing ~2.7 million barrels of oil equivalent per day; Brazil's total crude output is ~3.4 million barrels/day." },
      { n: "Vale", d: "One of the world's top iron ore producers (~320-330 million tonnes a year)." },
      { n: "JBS / BRF", d: "JBS is the world's largest meat processor, with ~US$70+ billion revenue." },
      { n: "Embraer", d: "Third-largest commercial aircraft maker, with regional jets sold worldwide." },
      { n: "Itaú Unibanco / Ambev", d: "Latin America's largest private bank and a global brewer." },
      { n: "Agriculture and energy", d: "World's top exporter of soybeans (~100 million tonnes shipped), coffee, sugar and beef; about 85-90% of electricity comes from renewables, mainly hydropower." }
    ],
    riskMore: [
      "Brazil records ~40,000 homicides a year (~20 per 100,000). Gangs such as PCC and Comando Vermelho control prisons and drug routes and have expanded into the Amazon. Watch: homicide trends, police operations in Rio and São Paulo, prison unrest.",
      "Gross public debt is ~85% of GDP with a primary deficit; the policy interest rate has been in the double digits, among the highest of large economies. Watch: fiscal-framework compliance, SELIC rate path, real exchange rate.",
      "Politics are sharply split between Lula's left and the Bolsonaro movement; the January 2023 riots in Brasília and legal cases against the former president keep tensions high. Watch: elections, court rulings, congressional deals.",
      "Deforestation fell sharply after 2023 but wildfires and drought in 2023-2024 hit record levels; the Amazon is a global carbon store. EU deforestation rules and the EU-Mercosur trade deal are linked to this record. Watch: INPE deforestation data, fire counts, river levels."
    ]
  },
  nigeria: {
    partiesNote: "Competitive multi-party system, but two parties have dominated since 1999 and defections between parties are common.",
    parties: [
      { n: "All Progressives Congress (APC)", s: "Ruling · big-tent center-right", a: "Economic reform (fuel-subsidy removal, exchange-rate unification), security and infrastructure spending, agricultural expansion." },
      { n: "Peoples Democratic Party (PDP)", s: "Main historical opponent · ruled 1999-2015", a: "Centrist, market-friendly platform; federal unity and power rotation between north and south." },
      { n: "Labour Party (LP)", s: "Social-democratic · surged in 2023", a: "Anti-corruption, youth empowerment, stronger social spending and economic transparency." },
      { n: "New Nigeria Peoples Party (NNPP)", s: "Regional strength in the north", a: "Populist and northern-focused; strong in Kano state." }
    ],
    companies: [
      { n: "Dangote Group", d: "Dangote Refinery (650,000 barrels/day, one of the world's largest single-train refineries) and Africa's biggest cement producer." },
      { n: "NNPC", d: "State oil company; Nigeria produces ~1.5 million barrels/day of crude and holds ~37 billion barrels of reserves." },
      { n: "Natural gas", d: "Over 200 trillion cubic feet of reserves, among the largest in Africa; Nigeria LNG is a major exporter." },
      { n: "MTN Nigeria / Airtel", d: "Telecom leaders with 100+ million subscribers each across the market." },
      { n: "Flutterwave / Paystack / Opay", d: "Fintech: Paystack was acquired by Stripe in 2020 for about US$200 million; Flutterwave was valued at US$3 billion in 2022." },
      { n: "Demographics", d: "About 224 million people with a median age under 20, the largest consumer market in Africa; remittances are roughly US$20 billion a year." }
    ],
    riskMore: [
      "Boko Haram and ISWAP in the northeast, armed bandits and kidnappings in the northwest, farmer-herder clashes in the Middle Belt, and separatist violence in the southeast. Thousands are killed each year. Watch: kidnapping incidents, attacks on schools and highways, military operations.",
      "Removing fuel subsidies and unifying the exchange rate in 2023 caused the naira to lose more than half of its value; annual inflation rose above 30% and food prices surged. Watch: naira rate, central bank rates, inflation prints, food-price indexes.",
      "Crude oil output has lagged OPEC quota because of pipeline theft, sabotage and underinvestment; oil provides most export earnings and a large share of government revenue. Watch: monthly production, Dangote refinery supply, Niger Delta incidents.",
      "Around four in ten Nigerians live below the national poverty line (World Bank estimates 40%+), and millions of young people enter the labor market each year. Watch: unemployment and underemployment data, emigration (\"japa\"), protests."
    ]
  },
  germany: {
    partiesNote: "Proportional system that usually requires coalitions. After the February 2025 election the CDU/CSU led a coalition with the SPD; check the current government.",
    parties: [
      { n: "CDU/CSU (the Union)", s: "Center-right · largest party in Feb 2025 (~28%)", a: "Fiscal prudence, business-friendly tax and regulation reform, tighter migration, strong NATO and transatlantic ties, more defense spending." },
      { n: "Alternative für Deutschland (AfD)", s: "Far-right · second place (~21%)", a: "Sharp immigration cuts, skepticism of the EU and euro-area rules, opposition to Green energy policy, and a more conciliatory stance toward Russia. The domestic intelligence agency's extremism classification of the party is being contested in court." },
      { n: "Social Democratic Party (SPD)", s: "Center-left (~16%)", a: "Minimum wage, pensions and worker protection, social spending, support for Ukraine, EU integration." },
      { n: "Greens", s: "Center-left, ecological (~12%)", a: "Climate protection, renewable energy and phasing out coal, civil liberties, pro-EU." },
      { n: "Die Linke and FDP", s: "Left party / liberal party", a: "Wealth taxes and rent controls (Die Linke); lower taxes, the debt brake and deregulation (FDP, fell below the 5% threshold in 2025)." }
    ],
    companies: [
      { n: "Volkswagen Group / Mercedes-Benz / BMW", d: "VW sold ~9 million vehicles in 2024 with ~€325 billion revenue; autos are Germany's flagship export." },
      { n: "Siemens", d: "Industrial automation, rail and software with ~€78 billion revenue (FY2024)." },
      { n: "SAP", d: "Europe's largest software company, ~€34 billion revenue." },
      { n: "BASF / Bayer", d: "Chemicals (BASF ~€65 billion revenue) and agriculture and pharma." },
      { n: "Allianz / Deutsche Telekom / Rheinmetall", d: "Insurance, telecom and a leading European defense contractor." },
      { n: "Exports and Mittelstand", d: "Goods exports of ~€1.6 trillion; thousands of family-run niche world leaders (the Mittelstand); public debt only ~63% of GDP." }
    ],
    riskMore: [
      "Energy costs are well above those in the US and China since Russian pipeline gas ended, while Chinese carmakers and chemical firms compete hard. Industrial output has fallen from its 2017 peak. Watch: factory orders, plant closures and job cuts at VW, BASF and suppliers, industrial power prices.",
      "Nuclear plants closed in 2023, coal is being phased out, and grids and storage need large investment; the government is trying to cut power costs and speed up permitting. Watch: grid buildout, gas storage levels, renewable share, the wholesale power price.",
      "The AfD polls near or above 20% nationally and is first in several eastern states; other parties refuse to cooperate with it (the \"firewall\"), which complicates coalition-building. Watch: state elections, polls, court action on party classification.",
      "The population is aging and many industries report shortages of skilled workers; pension costs will keep rising. Watch: immigration of skilled workers, retirement-age debates, employment rates."
    ]
  }
};

// Merge profiles into COUNTRIES
(function () {
  if (!window.COUNTRIES) return;
  COUNTRIES.forEach(c => {
    const p = PROFILES[c.id]; if (!p) return;
    c.parties = p.parties; c.partiesNote = p.partiesNote; c.companies = p.companies;
    c.risks.forEach((r, i) => { r.more = p.riskMore[i]; });
  });
})();
