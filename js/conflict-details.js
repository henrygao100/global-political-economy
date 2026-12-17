// In-depth write-ups for each conflict, keyed by the slug of the conflict's title (see js/conflicts.js).
// Figures carry their source and date. Where a number could not be verified it says so.
// `since` (YYYY-MM-DD) lets the page compute how long a conflict has lasted. `scenarios` are editorial judgments, not forecasts.
// Researched 17 Dec 2026 from the sources listed on each entry; the newest reporting found is often months old, and each entry says so.
window.CONFLICT_DETAILS = {

"sudan-civil-war": {
  since: "2023-04-15", sinceNote: "Fighting broke out in Khartoum on 15 April 2023",
  status: "Ongoing. Mediation stalled.",
  asof: "Mostly Dec 2025 – Apr 2026 reporting, plus one Dec 2026 item on the truce talks",
  summary: "A power struggle between Sudan's army and the Rapid Support Forces (RSF) has become the world's largest displacement and hunger crisis. The country is effectively split: the army holds the east and centre, the RSF holds Darfur.",
  background: [
    "The war is between the Sudanese Armed Forces (SAF) under General Abdel Fattah al-Burhan and the paramilitary RSF under Mohamed Hamdan Dagalo, known as Hemedti. The two men had cooperated in the October 2021 coup that overthrew a civilian-military transitional government, which had itself come to power after the 2019 uprising that removed long-time ruler Omar al-Bashir (Al Jazeera).",
    "The RSF grew out of the Darfur militias that fought in the 2000s. A dispute over merging the RSF into the army, and who would lead the combined force, is widely reported as the trigger for the April 2023 fighting. Gold, Red Sea access and foreign backers raised the stakes."
  ],
  timeline: [
    ["2019", "Mass uprising removes President Omar al-Bashir."],
    ["Oct 2021", "Burhan and Hemedti jointly stage a coup against the transitional government."],
    ["15 Apr 2023", "Fighting erupts between the army and RSF, starting in Khartoum."],
    ["2023-24", "Violence spreads to Darfur, Kordofan and Gezira. RSF besieges El Fasher, the army's last stronghold in Darfur."],
    ["Oct 2025", "RSF captures El Fasher after an 18-month siege. The UN says at least 6,000 were killed in the first three days of the takeover."],
    ["Nov 2025", "A US-led Quad (US, Saudi Arabia, Egypt, UAE) proposes a three-month humanitarian truce. The RSF agrees; the army rejects it, citing the UAE's role. The RSF then declares a unilateral truce; fighting continues in Kordofan."],
    ["Q1 2026", "Nearly 700 civilians reported killed in drone strikes in the first three months (Al Jazeera). Hospitals in El Daein and al-Jabalain are hit."],
    ["Apr 2026", "Third anniversary: mediation described as repeatedly failed, 'no end in sight'."],
    ["Dec 2026", "Burhan says the army will not accept a truce 'imposed from outside' and tells the RSF to hand over its weapons. The UAE is reported to have left the Quad this month (single secondary source)."]
  ],
  toll: [
    ["Killed", "About 40,000 (WHO)", "Undated WHO figure cited by Al Jazeera, Apr 2026. Other estimates are far higher; a former US envoy has suggested up to 400,000. Nobody has a reliable count."],
    ["Displaced", "About 14 million", "UNHCR. Over a quarter of the 51 million population. 9.5 million inside Sudan (IOM, Nov 2025) and about 4.3 million refugees."],
    ["Refugees by country", "Egypt 1.5M, South Sudan 1.25M, Chad 1.2M", "UNHCR/IOM figures reported by Al Jazeera, Dec 2025."],
    ["Acute hunger", "21.2 million people (45%)", "IPC, Sept 2025: 6.3 million in emergency (Phase 4) and 375,000 in famine-level (Phase 5)."],
    ["Famine", "Confirmed in El Fasher and Kadugli", "At least 20 more districts at risk. Dilling believed similar (Al Jazeera, Dec 2025)."],
    ["In need of aid", "30.4 million", "About two-thirds of the population, including 15.6 million children (UN/OCHA via Al Jazeera)."],
    ["Children out of school", "10 million", "UN, Dec 2025."],
    ["Health system", "Under 25% of hospitals working", "WHO has verified 200+ attacks on healthcare with 2,052 deaths. Sudan had 82% of global deaths from attacks on healthcare in 2025."],
    ["Cholera", "Over 123,000 cases, 3,500+ deaths", "Undated figure from Al Jazeera, Dec 2025."],
    ["Sexual violence", "3,396 survivors treated", "MSF-supported facilities in North and South Darfur, Jan 2024 – Nov 2025."]
  ],
  damage: [
    "Agriculture, the main source of food and income for up to 80% of Sudanese, is being dismantled. Food production in Khartoum state is described as devastated, and a damaged veterinary lab has halted livestock vaccine production (FAO).",
    "Khartoum, once the country's economic centre, was heavily damaged and emptied of millions of residents; more than 2.7 million were displaced from Khartoum state alone (IOM).",
    "El Fasher is largely depopulated: fewer than 70,000 people remain (humanitarian groups cited by Amnesty).",
    "Disrupted shipping around the Red Sea and Gulf has complicated aid supply lines (WHO)."
  ],
  econ: ["sdn"],
  outlook: "The most likely path is a long, frozen-front war with Sudan de facto divided. Neither side has accepted the other's terms, and the army's December 2026 statement hardens its position. The Quad process has lost its UAE member just as it needed to pressure the RSF's reported backer. Humanitarian conditions are likely to worsen each rainy season (June–September), when access and displacement are hardest.",
  scenarios: [
    ["Most likely", "Partition in practice: army-held east and centre, RSF-held west, with continued drone strikes and fighting in Kordofan."],
    ["Possible", "A humanitarian truce that eases the siege towns, but without a political settlement, as earlier truces have failed."],
    ["Less likely", "Decisive military victory by either side, or a negotiated power-sharing deal."]
  ],
  watch: ["Fighting around El Obeid, Babanusa and the Kordofan front", "Drone strikes on cities and hospitals", "New IPC famine declarations", "Whether the Quad survives the UAE's exit and who replaces it", "Refugee flows into Chad, South Sudan and Egypt", "Funding gaps for the UN response"],
  pm: { q: "Sudan", must: "sudan" },
  sources: [
    ["Al Jazeera: After three years of war, what is the situation like in Sudan? (14 Apr 2026)", "https://www.aljazeera.com/amp/news/2026/4/14/after-three-years-of-war-what-is-the-situation-like-in-sudan"],
    ["Al Jazeera: Tracking Sudan's humanitarian crisis by the numbers (15 Dec 2025)", "https://www.aljazeera.com/news/2025/12/15/tracking-sudans-humanitarian-crisis-by-the-numbers"],
    ["Al Jazeera: Sudan army chief rejects the Quad's truce proposal (24 Nov 2025)", "https://www.aljazeera.com/news/2025/11/24/sudan-army-chief-rejects-truce-proposal-citing-uae-role"],
    ["The Defense Post: Sudan army chief rejects any truce imposed from outside (11 Dec 2026)", "https://thedefensepost.com/2026/12/11/sudan-truce-imposed-outside/"],
    ["Council on Foreign Relations: Civil war in Sudan", "https://www.cfr.org/global-conflict-tracker/conflict/power-struggle-sudan%29-"]
  ]
},

"us-israel-war-with-iran": {
  since: "2026-02-28", sinceNote: "The US and Israel attacked Iran on 28 February 2026",
  status: "Disputed ceasefire. Strait of Hormuz still contested.",
  asof: "Detailed reporting runs to early June 2026; December 2026 status is unverified and sources disagree",
  summary: "A war that began with US and Israeli strikes on Iran has disrupted global oil flows through the Strait of Hormuz. A ceasefire agreed in April has repeatedly frayed, and no durable settlement is confirmed.",
  background: [
    "Years of confrontation over Iran's nuclear programme, sanctions and its regional network of allies led to a direct war. According to PBS/AP, the US and Israel attacked Iran on 28 February 2026, 'setting off the wider war'. Iran retaliated with missile and drone attacks on Gulf countries hosting American forces.",
    "Iran has kept a chokehold on the Strait of Hormuz, through which a large share of the world's oil passes, which caused a global fuel crisis. The US responded with a naval blockade of Iranian ports. The war also drew in Hezbollah in Lebanon (see the separate entry)."
  ],
  timeline: [
    ["28 Feb 2026", "US and Israel attack Iran. Iran retaliates against Gulf states hosting US forces."],
    ["Spring 2026", "Iran closes the Strait of Hormuz, causing an oil-price spike and a global fuel crisis. Hezbollah enters the war (see Lebanon)."],
    ["7 Apr 2026", "US and Iran agree a two-week ceasefire. Iran announces the strait will reopen."],
    ["Apr 2026", "Pakistan hosts the first face-to-face US–Iran talks in 47 years (per one analysis). Iran re-closes the strait after the US imposes a naval blockade."],
    ["1 Jun 2026", "US bombs radar and drone sites after Iran shoots down an American drone; Iran fires missiles at US troops in Kuwait, which the US says it shot down (PBS)."],
    ["17 Jun 2026", "A memorandum of understanding committing both sides to end military operations is reported signed (single analysis source). Iran says it gives it authority over shipping; the US disputes this."],
    ["Dec 2026", "Reports of mines and attacks on tankers in Hormuz and Brent crude near US$88. Sources conflict on whether talks are live: one says Iran has 'no negotiations with the United States'; another reports the ceasefire was declared 'over'. Undated and unconfirmed."]
  ],
  toll: [
    ["Casualties", "No reliable total found", "None of the sources reviewed gave authoritative death tolls for Iran, Israel, the Gulf states or US forces. Check UN, Red Cross and national health ministry updates."],
    ["Oil", "Brent about US$87–88 (Dec 2026)", "Live blog and this site's own markets banner. Prices spiked during the strait closure and fall when traffic resumes."],
    ["Shipping", "Hormuz traffic disrupted", "Closed, partly reopened and re-closed during 2026; tankers reported hit by mines in Dec 2026 headlines."],
    ["Gulf oil facilities", "Oman suspended crude loading", "Mina al-Fahal terminal after an explosion near its berths, reportedly a drone attack (Reuters via Al Jazeera, Jun 2026)."]
  ],
  damage: [
    "A global fuel crisis during the strait's closure, with energy-price pain well beyond the region (PBS).",
    "Gulf energy infrastructure and US bases targeted by Iranian missiles and drones.",
    "President Trump has claimed US action 'obliterated' Iran's nuclear programme. This is his claim and is not independently verified in the sources reviewed.",
    "Dollar-cost estimates of the war were not found."
  ],
  econ: ["irn"],
  outlook: "The core dispute is unresolved: the US demands Iran reopen the strait and make major concessions on enriched uranium, while Iran wants a lasting end to the war, an end to the blockade and sanctions relief (PBS). Iran says it will not discuss nuclear issues until a more durable truce exists. The term 'ceasefire' has been 'rapidly losing its meaning' (PBS, June 2026). Expect continued tit-for-tat strikes and sporadic shipping incidents unless a signed deal covers shipping, sanctions and the nuclear file together.",
  scenarios: [
    ["Most likely", "A gray zone of partial truce, periodic strikes, contested shipping and oil prices that react to each incident."],
    ["Possible", "A comprehensive deal trading strait access and nuclear limits for sanctions relief."],
    ["Risk", "Full resumption of war, with a renewed closure of Hormuz and an oil-price spike."]
  ],
  watch: ["Tanker attacks and mines in Hormuz", "Brent crude and shipping insurance rates", "Whether talks resume and where", "US sanctions and blockade decisions", "Israeli action in Lebanon, which Iran links to any deal", "Iran's stock of highly enriched uranium"],
  pm: { q: "Iran", must: "iran" },
  sources: [
    ["PBS/AP: There are supposed to be ceasefires across the Middle East. The fighting is worsening (2 Jun 2026)", "https://www.pbs.org/newshour/world/there-are-supposed-to-be-ceasefires-across-the-middle-east-the-fighting-is-worsening"],
    ["Al Jazeera: Iran war day 98 (5 Jun 2026)", "https://www.aljazeera.com/amp/news/2026/6/5/iran-war-day-98-tehran-raises-doubts-on-deal-as-lebanon-fighting-continues"],
    ["Anadolu: Oil prices fall as Strait of Hormuz traffic rebounds after ceasefire", "https://www.aa.com.tr/en/energy/oil/oil-prices-fall-as-strait-of-hormuz-traffic-rebounds-after-ceasefire/57960"],
    ["Anadolu: Oil prices rise as US–Iran talks stalled over Hormuz demands", "https://www.aa.com.tr/en/energy/oil/oil-prices-rise-as-us-iran-talks-stalled-over-hormuz-demands/59829"]
  ]
},

"israel-hezbollah-war-in-lebanon": {
  since: "2026-03-02", sinceNote: "Lebanon's health ministry counts casualties from 2 March 2026",
  status: "Repeated ceasefires, fighting continues",
  asof: "Early June 2026 reporting; later developments not verified",
  summary: "Hezbollah joined the wider Iran war after the 28 February attack, and Israel responded with strikes and its deepest ground incursion into Lebanon since the 1982–2000 occupation. Several ceasefires have had little effect.",
  background: [
    "Hezbollah, the Iran-backed Lebanese group, had held its fire until the US and Israel attacked Iran on 28 February 2026 (PBS/AP). This followed the 2024 Israel–Hezbollah war and a November 2024 ceasefire.",
    "Israel says it will keep fighting until rocket and drone threats end, 'either by its own actions or by the Lebanese government disarming Hezbollah'. Iran demands a Lebanon ceasefire as part of any US–Iran truce."
  ],
  timeline: [
    ["2 Mar 2026", "Casualty count begins as Israel strikes Lebanon after Hezbollah joins the war."],
    ["Apr 2026", "A ceasefire is reached in April, but Hezbollah never officially agreed to it and it 'has had little impact' (PBS). Israel authorises direct talks with Lebanon."],
    ["27 May 2026", "Israeli strikes kill 31 people in Lebanon in a single day (Al Jazeera headline)."],
    ["By 2 Jun 2026", "Israeli troops have raised their flag over Beaufort castle, the deepest incursion into southern Lebanon since the 1982–2000 occupation (PBS/AP)."],
    ["5 Jun 2026", "A new US-brokered agreement is reached by Lebanese and Israeli officials in Washington. Hezbollah leader Naim Qassem calls it a 'farce' and demands a full Israeli pullout."]
  ],
  toll: [
    ["Killed in Lebanon", "At least 3,526", "Lebanon's Ministry of Public Health, since 2 March, as of 5 June 2026 (Al Jazeera). A later search result cited 3,637 killed and 11,188 injured."],
    ["Wounded", "At least 10,733", "Same source and date."],
    ["Peacekeepers", "3 Indonesian peacekeepers killed", "In southern Lebanon, April 2026 (Asharq Al-Awsat)."]
  ],
  damage: [
    "Large areas of southern Lebanon were evacuated or destroyed; Israel told residents across the south to leave.",
    "Lebanon's economy was already collapsed after 2019, with a banking crisis and no IMF deal; the war deepens reconstruction needs. No dollar estimate was found in the sources reviewed."
  ],
  econ: ["lbn"],
  outlook: "Each ceasefire has been undone by the fact that Hezbollah did not sign up to them, and Israel says it will not stop while the group is armed. Progress is tied to the US–Iran track: Iran wants Lebanon covered in any deal. A durable outcome likely requires Hezbollah disarmament steps by the Lebanese state, which are politically very hard.",
  scenarios: [
    ["Most likely", "Low-intensity war: Israeli strikes and occupation of border areas, Hezbollah attacks, negotiations on the side."],
    ["Possible", "A comprehensive arrangement tied to a US–Iran deal, with Israeli withdrawal and Lebanese army deployment."],
    ["Risk", "Escalation to deeper Israeli ground operations or strikes on Beirut."]
  ],
  watch: ["Israeli ground positions in the south", "Lebanese government steps on disarmament", "US–Iran talks and whether Lebanon is included", "Civilian casualty counts from Lebanon's health ministry"],
  pm: { q: "Lebanon", must: "lebanon|hezbollah" },
  sources: [
    ["PBS/AP: There are supposed to be ceasefires across the Middle East (2 Jun 2026)", "https://www.pbs.org/newshour/world/there-are-supposed-to-be-ceasefires-across-the-middle-east-the-fighting-is-worsening"],
    ["Al Jazeera: Iran war day 98 (5 Jun 2026)", "https://www.aljazeera.com/amp/news/2026/6/5/iran-war-day-98-tehran-raises-doubts-on-deal-as-lebanon-fighting-continues"],
    ["Asharq Al-Awsat: Gaza marks 6 months of a ceasefire (Apr 2026)", "https://english.aawsat.com/features/5260825-gaza-marks-6-months-ceasefire-may-offer-lessons-iran-war"]
  ]
},

"gaza-war-and-ceasefire": {
  since: "2023-10-07", sinceNote: "The war began after Hamas's 7 October 2023 attack; a ceasefire has held loosely since 10 October 2025",
  status: "Ceasefire since Oct 2025, with regular strikes",
  asof: "Reporting from April and early June 2026",
  summary: "The ceasefire freed all remaining hostages, but Hamas has not disarmed, Israeli forces control more of Gaza than when it began, reconstruction has not started and an international stabilisation force has not appeared.",
  background: [
    "The war began on 7 October 2023 with Hamas's attack on Israel and Israel's military campaign in Gaza. A US-brokered ceasefire took effect on 10 October 2025 (Asharq Al-Awsat) and led to the release of all remaining hostages (PBS/AP).",
    "A 'Board of Peace' launched with US$7 billion in pledges, but it has not met again and is still waiting for Hamas to respond to its proposal on disarming. A US official said 'patience is not unlimited'. The Iran war has worsened Gaza's humanitarian conditions."
  ],
  timeline: [
    ["7 Oct 2023", "Hamas attacks Israel; Israel launches war in Gaza."],
    ["10 Oct 2025", "Ceasefire takes effect. All remaining hostages released."],
    ["Feb 2026", "The Board of Peace holds its first meeting with US$7 billion in pledges. Nine days later the US and Israel attack Iran, which stalls Gaza diplomacy."],
    ["Mar 2026", "Trucks entering Gaza fall by 80% in the first two weeks of March (five aid groups)."],
    ["Apr 2026", "Six months into the ceasefire: Gaza's health ministry says 738 killed since it began and 72,317 killed in the whole war."],
    ["2 Jun 2026", "At least 932 Palestinians killed since the ceasefire. Israel controls about 60% of Gaza, up from about half at signing; Netanyahu has said it plans to take 70%."]
  ],
  toll: [
    ["Killed in the war", "72,317", "Gaza health ministry as of about 9 April 2026 (Asharq Al-Awsat). An earlier report put it at 70,369."],
    ["Killed since the ceasefire", "At least 932", "Local health officials, as of 2 June 2026 (PBS/AP)."],
    ["Territory held by Israel", "About 60%", "PBS/AP, June 2026, versus about half at the ceasefire."],
    ["Aid", "Trucks down 80% in March 2026", "Aid enters through a single Israeli-controlled crossing; medical evacuations have stalled."],
    ["People in tents", "Hundreds of thousands", "PBS/AP. Gaza's population is about 2 million."]
  ],
  damage: [
    "Much of the territory is flattened, and reconstruction 'has yet to begin' (PBS/AP).",
    "The Palestinian administration meant to run Gaza is 'still in limbo'. An international stabilisation force has not materialised; Indonesia is among the few confirmed contributors."
  ],
  econ: [],
  outlook: "The ceasefire has frozen the war without ending it. The sequence the plan depends on, Hamas disarmament, an international force, Israeli withdrawal and reconstruction, has not started. Israel has advanced, not withdrawn, and says Hamas must be disarmed. Without movement on disarmament, strikes are likely to continue and reconstruction funding to stay stalled.",
  scenarios: [
    ["Most likely", "A grinding ceasefire: periodic Israeli strikes, Israeli control of a majority of the territory, minimal reconstruction."],
    ["Possible", "A disarmament and stabilisation breakthrough that unlocks reconstruction money."],
    ["Risk", "Return to full-scale war, particularly if the Iran or Lebanon fronts escalate."]
  ],
  watch: ["Hamas response on disarmament", "Deployment of the international stabilisation force", "Aid truck counts and medical evacuations", "Israeli-held territory share", "Board of Peace meetings and funding"],
  pm: { q: "Gaza", must: "gaza" },
  sources: [
    ["Asharq Al-Awsat: Gaza marks 6 months of a ceasefire (Apr 2026)", "https://english.aawsat.com/features/5260825-gaza-marks-6-months-ceasefire-may-offer-lessons-iran-war"],
    ["PBS/AP: There are supposed to be ceasefires across the Middle East (2 Jun 2026)", "https://www.pbs.org/newshour/world/there-are-supposed-to-be-ceasefires-across-the-middle-east-the-fighting-is-worsening"]
  ]
},

"russia-ukraine-war": {
  since: "2022-02-24", sinceNote: "Full-scale invasion on 24 February 2022; the conflict dates to 2014",
  status: "Ongoing, in its fifth year. Peace talks inconclusive.",
  asof: "Talks reporting through Oct 2026; no casualty data found",
  summary: "Russia's full-scale invasion has become Europe's largest land war since 1945. Talks mediated by the US have repeatedly stalled over territory.",
  background: [
    "Russia annexed Crimea and backed separatists in eastern Ukraine in 2014, then launched a full-scale invasion on 24 February 2022. Ukraine has resisted with large Western military and financial support. Russia says it will not halt the fighting until a comprehensive peace deal is reached; Ukraine's president argues that ceding land would leave it more vulnerable to future attacks.",
    "Territory remains the central sticking point (ABC News, early 2026). Talks have run in several formats: direct Istanbul talks in 2025 that produced prisoner swaps but no ceasefire; US-brokered discussions of a peace plan in late 2025; trilateral talks in Geneva in February 2026 that ended without a breakthrough; and a signal in October 2026 that both sides would resume US-brokered talks."
  ],
  timeline: [
    ["2014", "Russia annexes Crimea and backs separatists in Donbas."],
    ["24 Feb 2022", "Full-scale invasion begins."],
    ["2025", "Direct talks in Istanbul produce prisoner swaps but no ceasefire."],
    ["Late 2025", "US peace plan discussed; a Kremlin envoy says 'so far a compromise hasn't been found' on territory."],
    ["Feb 2026", "Trilateral talks in Geneva end without a breakthrough; the war enters its fifth year."],
    ["Oct 2026", "Ukraine and Russia signal willingness to resume US-brokered talks; steep obstacles remain (AP)."]
  ],
  toll: [
    ["Casualties", "Not verified", "No authoritative casualty figures were found in the sources reviewed. Estimates from governments and research groups run to hundreds of thousands of killed and wounded on both sides."],
    ["Reconstruction needs", "About US$524 billion over a decade", "World Bank and partners' rapid damage and needs assessment, Feb 2025 (from memory; verify the latest edition)."],
    ["Refugees", "Roughly 6 million Ukrainians abroad", "UNHCR figures from 2024–25 (from memory; verify)."]
  ],
  damage: [
    "Large parts of Ukraine's eastern and southern cities, housing and energy grid are destroyed or damaged; Russia has struck power generation repeatedly and Ukraine has hit Russian refineries and ports.",
    "Russia's economy is on a war footing: high interest rates, labour shortages and heavy defence spending (see Russia's profile)."
  ],
  econ: ["ukr", "russia"],
  outlook: "Both sides still expect to gain by fighting. Russia refuses a ceasefire before a full deal, and Ukraine will not accept territorial concessions without security guarantees. The probable path is continued attritional fighting alongside intermittent talks, with US pressure the main variable. Any deal would need to settle territory, security guarantees for Ukraine, sanctions relief and the status of frozen Russian assets.",
  scenarios: [
    ["Most likely", "Continued war with on-and-off negotiations and incremental Russian gains."],
    ["Possible", "A ceasefire along current lines tied to security guarantees and phased sanctions relief."],
    ["Risk", "Escalation involving NATO members, or a collapse in Western support."]
  ],
  watch: ["The next round of US-brokered talks", "US and European aid decisions", "Energy-grid and refinery strikes", "Front-line changes in the east", "EU sanctions renewals (Jan 31 and Jul 31)", "Prediction-market odds on a ceasefire"],
  pm: { q: "Russia Ukraine ceasefire", must: "ukraine" },
  sources: [
    ["AP/Boston Globe: Ukraine and Russia eye new peace talks (24 Oct 2026)", "https://www.bostonglobe.com/2026/10/24/world/ukraine-russia-peace-talks-melania-trump-obstacles/"],
    ["Al Jazeera: 'Difficult' Russia-Ukraine talks conclude without breakthrough (18 Feb 2026)", "https://www.aljazeera.com/news/2026/2/18/russia-ukraine-talks-to-resume-in-geneva-as-us-claims-meaningful-progress"],
    ["ABC News: 4 years into the invasion, fundamental sticking points remain", "https://abc7.com/post/ukraine-russia-enter-5th-year-war-insoluble-obstacles-peace/18644775/"],
    ["PBS: Russia says US peace plan talks are proceeding constructively", "https://www.pbs.org/newshour/world/russia-says-u-s-peace-plan-talks-for-ukraine-are-proceeding-constructively"]
  ]
},

"eastern-dr-congo-conflict": {
  since: "2021-11-01", sinceNote: "M23 resumed its insurgency in late 2021; a major offensive began in January 2025",
  status: "Peace deals signed, fighting continues",
  asof: "Reporting through Dec 2025; no 2026 updates were found",
  summary: "The Rwanda-backed M23 rebels captured Goma and Bukavu in early 2025. US- and Qatar-brokered agreements have been signed but fighting has continued, including an advance on Uvira.",
  background: [
    "The M23 group, which Congo and UN experts say is backed by Rwanda (Rwanda denies it), seized Goma in January 2025 and Bukavu in February 2025. Eastern Congo holds large reserves of cobalt, copper, coltan and gold, so the war is entangled with global critical-minerals supply.",
    "Diplomacy has run on two tracks: a US-brokered deal between Congo and Rwanda, and a Qatar-hosted process between Congo and M23. Fighting flared within hours of the December 2025 ceremony, and Al Jazeera reported 'peace prospects dire' as M23 pushed on."
  ],
  timeline: [
    ["2021", "M23 resumes its insurgency."],
    ["Jan–Feb 2025", "M23 captures Goma and Bukavu."],
    ["27 Jun 2025", "Foreign ministers of Congo and Rwanda sign a peace deal in Washington."],
    ["15 Nov 2025", "Congo and M23 sign a framework agreement in Doha."],
    ["4 Dec 2025", "Presidents sign the Washington deal; fighting flares in the same hours."],
    ["Dec 2025", "M23 advances on the key city of Uvira despite the deals."]
  ],
  toll: [
    ["Displaced in Congo", "About 7 million", "UN figure cited by reporting, Dec 2025. At least 1.2 million had been displaced before the latest upsurge."],
    ["Food aid needed", "28 million", "WFP, mid-2025: nearly a quarter of the population."],
    ["Newly displaced", "200,000+", "Fled a new advance during the Trump-deal period (Nation Africa)."]
  ],
  damage: [
    "Mining supply chains for cobalt and coltan are disrupted and illegally taxed by armed groups. Congo supplies about 70% of the world's cobalt.",
    "Cities held by M23 run parallel administrations; banks and trade routes have been disrupted."
  ],
  econ: ["cod"],
  outlook: "The agreements address Rwanda's and M23's concerns on paper but leave the underlying disputes over territory, armed groups and minerals unresolved. Without verification and enforcement, local fighting is likely to continue. Western minerals deals are tying the US to the outcome.",
  scenarios: [
    ["Most likely", "Continued fighting punctuated by talks, with M23 holding territory."],
    ["Possible", "Gradual implementation of the Washington and Doha frameworks, with troop withdrawals."],
    ["Risk", "Regional escalation involving Rwanda, Burundi and Uganda."]
  ],
  watch: ["Fighting around Uvira and the South Kivu front", "Rwandan troop withdrawals", "Implementation of the Doha framework", "US critical-minerals agreements", "Humanitarian funding"],
  pm: { q: "Congo", must: "congo|drc" },
  sources: [
    ["Al Jazeera: 'Peace prospects dire' as M23 fights on despite deal (23 Dec 2025)", "https://www.aljazeera.com/news/2025/12/23/peace-prospects-dire-more-tensions-as-m23-fights-on-in-drc-despite-deal"],
    ["Al Jazeera: Fighting flares in DR Congo within hours of Trump's peace deal ceremony (5 Dec 2025)", "https://aljazeera.com/news/2025/12/5/fighting-flares-in-dr-congo-within-hours-of-trumps-peace-deal-ceremony"],
    ["Al Jazeera: DRC and M23 sign framework deal after talks in Qatar (15 Nov 2025)", "https://www.aljazeera.com/news/2025/11/15/drc-rwanda-backed-m23-sign-framework-deal-for-peace-after-talks-in-qatar"]
  ]
},

"myanmar-civil-war": {
  since: "2021-02-01", sinceNote: "Military coup on 1 February 2021",
  status: "Ongoing. Junta-run election held.",
  asof: "Reporting from Dec 2025 – Aug 2026",
  summary: "The military seized power in 2021 and has been fighting a nationwide resistance. It staged a phased election from 28 December 2025 that critics called a sham, and the junta-backed USDP won.",
  background: [
    "After the 2021 coup against the elected government, mass protests turned into armed resistance by new 'People's Defence Forces' and long-established ethnic armed organisations. The military has relied on air strikes, which have hit hospitals and schools.",
    "The junta held elections in phases starting 28 December 2025. Major opposition parties were barred or jailed, and many areas could not vote. Turnout was reported as extremely low, and the junta-backed USDP won a majority (PBS, Irrawaddy)."
  ],
  timeline: [
    ["1 Feb 2021", "Military coup removes the elected government."],
    ["2021–23", "Protests become armed resistance; ethnic armies expand their territory."],
    ["28 Dec 2025", "Junta begins a phased election; the USDP sweeps the first and final phases."],
    ["29 Jan 2026", "Human Rights Watch says junta atrocities have surged five years after the coup."],
    ["Aug 2026", "Reports that the military escalated attacks on civilians ahead of the elections."]
  ],
  toll: [
    ["Displaced", "3.6 to 5.2 million", "Human Rights Watch/Amnesty put it at at least 3.6 million; the UN cited nearly 5.2 million (Jan 2026)."],
    ["Killed", "100,000+ since the coup (claim)", "A Defense Post report; not independently verified."],
    ["Landmines and explosives", "357+ casualties in 2025", "Including 96 children (reported)."],
    ["Single strikes", "Rakhine hospital: 30+ killed", "A strike on a boarding school killed 19 students."]
  ],
  damage: [
    "Large parts of the country are outside junta control; the economy has contracted sharply and the currency has weakened.",
    "Rare-earth mining in Kachin, scam compounds and refugee flows spill into China, Thailand, India and Bangladesh."
  ],
  econ: ["mmr"],
  outlook: "The election gave the junta a civilian-looking cover but did not end the war or win Western recognition. China, Russia and India deal with the military; neighbours press for talks. Neither side is close to a decisive win.",
  scenarios: [
    ["Most likely", "Prolonged civil war with a junta-run 'civilian' government."],
    ["Possible", "China-brokered local ceasefires with some ethnic armies."],
    ["Less likely", "A national negotiated settlement."]
  ],
  watch: ["Air strikes on civilian sites", "Battlefield changes in Rakhine, Kachin and Shan states", "Chinese mediation", "Refugee flows and scam-compound crackdowns"],
  pm: { q: "Myanmar", must: "myanmar|burma" },
  sources: [
    ["Al Jazeera: What's happening in Myanmar's civil war as the military holds elections (27 Dec 2025)", "https://www.aljazeera.com/news/2025/12/27/whats-happening-in-myanmars-civil-war-as-military-holds-elections"],
    ["Human Rights Watch: Myanmar junta atrocities surge 5 years since coup (29 Jan 2026)", "https://www.hrw.org/news/2026/01/29/myanmar-junta-atrocities-surge-5-years-since-coup"],
    ["PBS: Critics call Myanmar's first elections since the coup a sham", "https://www.pbs.org/newshour/show/critics-call-myanmars-first-elections-since-military-coup-a-sham-as-civil-war-rages-on"],
    ["Council on Foreign Relations: Civil war in Myanmar", "https://www.cfr.org/global-conflict-tracker/conflict/rohingya-crisis-myanmar"]
  ]
},

"haiti-gang-crisis": {
  since: "2021-07-07", sinceNote: "Gang power surged after the president's assassination on 7 July 2021",
  status: "Ongoing. UN-backed force deploying.",
  asof: "Reporting through April 2026",
  summary: "Armed gangs control most of Port-au-Prince, with mass displacement and no elected national officials. A UN-authorised Gang Suppression Force began arriving in April 2026.",
  background: [
    "Haiti's gangs expanded after President Jovenel Moïse was assassinated in 2021, filling a state vacuum. They control most of the capital and key roads and have attacked prisons and ports.",
    "The UN Security Council authorised a Gang Suppression Force of up to 5,500 with the power to arrest gang members on 30 September 2025. The first troops, from Chad, arrived around 1 April 2026; the initial mandate is 12 months and the force has faced funding shortfalls."
  ],
  timeline: [
    ["7 Jul 2021", "President Moïse assassinated."],
    ["2023–24", "Gangs consolidate control; the earlier Kenya-led mission struggles."],
    ["30 Sep 2025", "UN Security Council authorises the Gang Suppression Force."],
    ["1 Apr 2026", "First troops from the force arrive (from Chad)."]
  ],
  toll: [
    ["Displaced", "More than 1.4 million", "Forced from their homes by gang violence."],
    ["Killed (Jan–Sep 2025)", "At least 4,388", "BINUH, the UN mission in Haiti."],
    ["Killed (Dec 2025–Feb 2026)", "More than 2,400", "Many were suspected gang members as police operations intensified."],
    ["Force size", "Up to 5,500 authorised", "Actual deployment is far smaller so far."]
  ],
  damage: [
    "Much of Port-au-Prince is inaccessible; hospitals, schools and businesses have closed or relocated.",
    "Large parts of the population face acute hunger; the economy has shrunk for years."
  ],
  econ: ["hti"],
  outlook: "The force and a police drone task force have made fragile gains, but experts note they are hard to sustain without funding and political transition. A lasting solution would need security, an elected government and economic recovery, none of which is close.",
  scenarios: [
    ["Most likely", "Contested progress: gains in some areas, gangs adapting elsewhere."],
    ["Possible", "A transition to elections backed by stronger security."],
    ["Risk", "Force underfunded and withdrawn after its 12-month mandate."]
  ],
  watch: ["Troop arrivals and funding", "Gang control of main roads and the port", "Election timetable", "Displacement figures"],
  pm: { q: "Haiti", must: "haiti" },
  sources: [
    ["Al Jazeera: First troops from UN-backed Gang Suppression Force arrive in Haiti (1 Apr 2026)", "https://www.aljazeera.com/news/2026/4/1/first-troops-from-un-backed-gang-suppression-force-arrive-in-haiti"],
    ["Council on Foreign Relations: Can the new Gang Suppression Force bring relief to Haiti?", "https://www.cfr.org/article/can-new-gang-suppression-force-bring-relief-haiti"],
    ["UN Geneva: Fighting back against gangs", "https://www.ungeneva.org/en/news-media/news/2025/10/111305/fighting-back-against-gangs-what-haitis-new-un-backed-force"]
  ]
},

"taiwan-strait": {
  since: null, sinceNote: "A tension, not an active war. China has claimed Taiwan since 1949.",
  status: "Gray-zone pressure, no war",
  asof: "Background knowledge; not checked against 2026 reporting",
  summary: "China claims Taiwan and has increased military and coercive pressure; Taiwan makes most of the world's most advanced chips, so a crisis would hit the global economy.",
  background: [
    "The Chinese Communist Party has never governed Taiwan but claims it, and Beijing has not ruled out force. The US is not formally committed to defend Taiwan but supplies it with arms under the Taiwan Relations Act.",
    "Pressure has taken the form of large named military exercises around the island, air and naval incursions, cyber and economic coercion. TSMC makes the majority of the world's most advanced semiconductors."
  ],
  timeline: [["1949", "Nationalist government retreats to Taiwan after the civil war."], ["2022–2025", "Repeated large PLA exercises around Taiwan after high-profile visits and political events."]],
  toll: [["Active fighting", "None", "No war; the risk is economic and military escalation."], ["Chips", "Majority of leading-edge production", "TSMC (see Taiwan's profile)."]],
  damage: ["A blockade or invasion would disrupt semiconductor supply and about a fifth of global trade that passes the Taiwan Strait, in estimates commonly cited by analysts."],
  econ: [],
  outlook: "Most analysts see coercion short of war as the likelier path, with risk rising around political triggers and US–China tension. Prediction markets price a Chinese invasion in the near term as unlikely, but not negligible.",
  scenarios: [["Most likely", "Continued gray-zone pressure and exercises."], ["Possible", "A blockade-style quarantine."], ["Low probability, high impact", "Invasion."]],
  watch: ["Size and frequency of PLA exercises", "US arms sales and political visits", "Taiwan election results", "Export controls on chips"],
  pm: { q: "China invade Taiwan", must: "taiwan" },
  sources: []
},

"sahel-and-nigeria-insecurity": {
  since: "2012-01-01", sinceNote: "The Mali insurgency began in 2012; Boko Haram's uprising in Nigeria in 2009",
  status: "Ongoing and expanding",
  asof: "Background knowledge; not checked against 2026 reporting",
  summary: "Jihadist groups tied to al-Qaeda and the Islamic State have spread across Mali, Burkina Faso and Niger, where military juntas have replaced elected governments, and now threaten coastal states.",
  background: [
    "Coups in Mali (2020, 2021), Burkina Faso (2022, twice) and Niger (2023) brought juntas that expelled French forces, turned to Russia's Africa Corps for security, formed the Alliance of Sahel States and left the regional bloc ECOWAS in 2025.",
    "In Nigeria, Boko Haram and its offshoot ISWAP have fought in the northeast since 2009, while banditry and kidnapping afflict the northwest. Late 2025 reporting described jihadists blockading fuel supplies to Bamako."
  ],
  timeline: [["2012", "Insurgency begins in northern Mali."], ["2020–23", "Coups in Mali, Burkina Faso and Niger."], ["2025", "Sahel juntas leave ECOWAS."]],
  toll: [["Violence", "Among the world's deadliest conflict zones", "Thousands killed a year and millions displaced (ACLED and UN data; verify the latest)."]],
  damage: ["Farming, trade routes and schools are disrupted across the region; the juntas' break with ECOWAS and the West has cut aid and investment."],
  econ: ["mli", "bfa", "ner"],
  outlook: "Security has deteriorated under the juntas and the insurgency is spreading south toward Benin, Togo and Nigeria. A negotiated end is unlikely soon.",
  scenarios: [["Most likely", "Continued expansion of jihadist control in rural areas."], ["Risk", "Fall of a capital's supply lines or a regime."]],
  watch: ["Fuel blockades and attacks near capitals", "Spillover into Benin, Togo and Nigeria", "Russian security role", "Further coups"],
  pm: { q: "Mali", must: "mali" },
  sources: []
},

"india-pakistan-and-india-china-borders": {
  since: null, sinceNote: "Unresolved disputes since 1947 (Kashmir) and 1962 (China border)",
  status: "Tense, no active war",
  asof: "Background knowledge; not checked against 2026 reporting",
  summary: "Nuclear-armed neighbours with unresolved disputes. India and Pakistan fought a brief conflict in May 2025 after a deadly attack in Kashmir.",
  background: [
    "A militant attack in Pahalgam, Kashmir, on 22 April 2025 killed 26 people. India launched strikes on Pakistan in early May ('Operation Sindoor') and the two exchanged missile and drone fire before a ceasefire on 10 May 2025. India also placed the Indus Waters Treaty in abeyance.",
    "On the China border, a 2020 clash at Galwan killed 20 Indian soldiers; an October 2024 patrolling agreement eased tensions."
  ],
  timeline: [["22 Apr 2025", "Pahalgam attack."], ["7–10 May 2025", "Cross-border strikes, then ceasefire."], ["Oct 2024", "India–China patrolling agreement."]],
  toll: [["Pahalgam attack", "26 killed", "22 April 2025."]],
  damage: ["Trade and transit between India and Pakistan are largely suspended; the water treaty dispute adds a long-term risk."],
  econ: [],
  outlook: "The ceasefire has held but the trigger for escalation remains another major militant attack in India.",
  scenarios: [["Most likely", "Cold peace with periodic crises."], ["Risk", "A new attack leads to rapid escalation."]],
  watch: ["Militant attacks in Kashmir", "Indus waters", "Line of Actual Control patrols"],
  pm: { q: "India Pakistan", must: "india;pakistan" },
  sources: []
},

"horn-of-africa-instability": {
  since: "2020-11-04", sinceNote: "Tigray war began 4 November 2020; Somalia's al-Shabaab insurgency since 2006",
  status: "Multiple unresolved conflicts",
  asof: "Background knowledge; not checked against 2026 reporting",
  summary: "Ethiopia has recovered from the Tigray war but faces insurgency in Amhara and Oromia; tension with Eritrea over Red Sea access; and Somalia continues to fight al-Shabaab.",
  background: [
    "The Tigray war (2020–22) ended with the Pretoria agreement in November 2022; estimates of its death toll are contested and run to hundreds of thousands. A Fano insurgency in Amhara began in 2023. Ethiopia's push for sea access has strained relations with Eritrea and Somalia, and the Grand Ethiopian Renaissance Dam, inaugurated in 2025, remains disputed by Egypt."
  ],
  timeline: [["Nov 2020", "Tigray war begins."], ["Nov 2022", "Pretoria peace agreement."], ["2023", "Amhara insurgency begins."], ["2025", "Nile dam inaugurated."]],
  toll: [["Tigray war", "Hundreds of thousands (contested)", "Estimates vary widely."]],
  damage: ["Tigray's economy and health system were devastated; Amhara and Oromia see ongoing violence and disrupted farming."],
  econ: ["eth"],
  outlook: "Several fronts could reignite, including between Ethiopia and Eritrea.",
  scenarios: [["Most likely", "Persistent insurgency and tension."], ["Risk", "Ethiopia–Eritrea war."]],
  watch: ["Ethiopia's 2026 election", "Eritrea border mobilisation", "Al-Shabaab offensives"],
  pm: { q: "Ethiopia", must: "ethiopia|eritrea" },
  sources: []
},

"pakistan-afghanistan-tensions": {
  since: null, sinceNote: "Rising since the Taliban took Kabul in 2021",
  status: "Tense, with periodic clashes",
  asof: "Background knowledge; not checked against 2026 reporting",
  summary: "Pakistan accuses the Taliban government of sheltering the Pakistani Taliban (TTP), whose attacks have surged; clashes and strikes have followed.",
  background: ["Border clashes and Pakistani air strikes have occurred since 2024, with truce talks mediated by regional states. The border is also a refugee and trade flashpoint."],
  timeline: [], toll: [], damage: ["Cross-border trade has been repeatedly closed."], econ: [],
  outlook: "Unless Kabul acts against the TTP, attacks and clashes are likely to continue.",
  scenarios: [["Most likely", "Intermittent clashes and closed crossings."]],
  watch: ["TTP attacks in Pakistan", "Border crossing closures", "Mediation talks"],
  pm: { q: "Pakistan Afghanistan", must: "pakistan;afghanistan" },
  sources: []
},

"criminal-violence-in-the-americas": {
  since: null, sinceNote: "Long-running; intensified in Ecuador from 2023",
  status: "Ongoing",
  asof: "Background knowledge; not checked against 2026 reporting",
  summary: "Cartels and gangs drive some of the world's highest homicide rates in Mexico, Ecuador, Colombia and Venezuela, and have drawn US military and policy action, including strikes on alleged drug-smuggling boats since 2025.",
  background: ["Mexico records tens of thousands of homicides a year; Ecuador's homicide rate rose several-fold after 2019 and a state of 'internal armed conflict' was declared in 2024; Colombia's coca cultivation reached record highs."],
  timeline: [], toll: [["Mexico homicides", "About 25–30 per 100,000", "Recent years' range."]], damage: ["Extortion and violence raise costs for business and drive migration."], econ: [],
  outlook: "Little sign of decline; US policy escalation adds risk.",
  scenarios: [["Most likely", "Persistent high violence."]],
  watch: ["US military and tariff actions tied to drugs", "Mexican cartel violence", "Ecuador's security policy"],
  pm: { q: "Mexico cartel", must: "mexic|cartel" },
  sources: []
},

"cabo-delgado-insurgency": {
  since: "2017-10-05", sinceNote: "The insurgency began in October 2017",
  status: "Ongoing, lower intensity than at its peak",
  asof: "Background knowledge; not checked against 2026 reporting",
  summary: "An Islamist insurgency in Mozambique's northern Cabo Delgado province has displaced hundreds of thousands and threatens large offshore LNG projects.",
  background: ["TotalEnergies declared force majeure on its US$20 billion LNG project in April 2021 after an attack on Palma; Rwandan and regional forces helped retake areas. Reports in late 2025 suggested the project would resume (verify)."],
  timeline: [["Oct 2017", "Insurgency begins."], ["Mar 2021", "Attack on Palma."], ["Apr 2021", "TotalEnergies declares force majeure."]],
  toll: [["Displaced", "Hundreds of thousands to about a million at peak", "UN estimates; verify the latest."]], damage: ["Delayed gas development that Mozambique's economy depends on."], econ: ["moz"],
  outlook: "Security gains are fragile; gas revenues depend on holding the north.",
  scenarios: [["Most likely", "Contained but unresolved insurgency."]],
  watch: ["Attacks near the LNG sites", "Rwandan troop presence", "LNG restart decisions"],
  pm: { q: "Mozambique", must: "mozambique" },
  sources: []
},

"korean-peninsula": {
  since: "1953-07-27", sinceNote: "The 1953 armistice ended fighting but not the war",
  status: "Armistice. Tension rising.",
  asof: "Background knowledge; not checked against 2026 reporting",
  summary: "North Korea has expanded its nuclear and missile arsenal and deepened ties with Russia, including sending troops in 2024, which raises concern in Seoul, Tokyo and Washington.",
  background: ["The Korean War ended in a ceasefire, not a peace treaty. North Korea has conducted six nuclear tests (2006–2017) and frequent missile launches. In late 2024 it sent thousands of troops to fight for Russia."],
  timeline: [["1950–53", "Korean War."], ["2006–2017", "Six nuclear tests."], ["2024", "Troops sent to Russia."]],
  toll: [], damage: [], econ: [],
  outlook: "Diplomacy with the US is stalled; expect continued missile tests.",
  scenarios: [["Most likely", "More tests and Russia cooperation."]],
  watch: ["Missile and nuclear tests", "Russia–North Korea military cooperation", "US–South Korea exercises"],
  pm: { q: "North Korea", must: "north korea" },
  sources: []
}
};
