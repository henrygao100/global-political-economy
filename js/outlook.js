// Party support and the 2027 calendar for the full-profile countries.
//
// SUPPORT: approximate vote share (%) from the most recent national election or polling I could
// recall, NOT a live poll. `basis` says exactly what each set is. Update after new elections.
// EVENTS: scheduled or expected decisions in the next ~12 months. `q`/`must` build the Polymarket
// query (see worker /predictions): every ";"-separated keyword group in `must` has to match for an
// odds card to be shown, so an unrelated market is never presented as if it were this event.

window.SUPPORT = {
  china: { none: "No competitive national elections. The Communist Party (~99 million members, roughly 7% of the population) holds all real power, so vote-share support is not measurable." },
  usa: {
    basis: "2024 presidential election, national popular vote. Party identification polls show roughly equal Republican and Democratic support, with ~40% identifying as independents. The November 2026 midterms have taken place; update with their results.",
    parties: [["Republican", 49.8], ["Democratic", 48.3]]
  },
  russia: {
    basis: "2021 State Duma party-list vote. A Duma election was scheduled for September 2026; update with those results. Independent polling is constrained by the political environment.",
    parties: [["United Russia", 49.8], ["Communist Party (KPRF)", 18.9], ["LDPR", 7.6], ["A Just Russia", 7.5], ["New People", 5.3]]
  },
  japan: {
    basis: "October 2024 House of Representatives, proportional-representation vote (approximate). Coalitions have shifted since; check the current government.",
    parties: [["LDP", 26.7], ["Constitutional Democratic (CDP)", 21.2], ["Democratic Party for the People", 11.3], ["Komeito", 10.9], ["Nippon Ishin", 9.4], ["Communist (JCP)", 6.2]]
  },
  france: {
    basis: "2024 legislative election, first round, by bloc. Polls since then show the National Rally at or above its 2024 level.",
    parties: [["National Rally and allies", 33.2], ["New Popular Front (left alliance)", 28.1], ["Ensemble (Renaissance and allies)", 20.0], ["Les Républicains and allies", 10.2]]
  },
  india: {
    basis: "2024 Lok Sabha election, national vote share (approximate).",
    parties: [["BJP", 36.6], ["Indian National Congress", 21.2], ["Samajwadi Party", 4.6], ["Trinamool Congress", 4.4], ["TDP", 2.1], ["DMK", 1.8]]
  },
  uk: {
    basis: "Approximate national polling average from late 2025. At the July 2024 general election: Labour 33.7%, Conservative 23.7%, Reform UK 14.3%, Liberal Democrat 12.2%, Green 6.7%, SNP 2.5%. Polls move frequently; verify with a current poll tracker.",
    parties: [["Reform UK", 29], ["Labour", 21], ["Conservative", 18], ["Liberal Democrat", 13], ["Green", 12]]
  },
  brazil: {
    basis: "2022 presidential election, first round. A general election was held in October 2026; update with those results.",
    parties: [["Lula (Workers' Party)", 48.4], ["Bolsonaro (Liberal Party)", 43.2], ["Tebet (MDB)", 4.2], ["Gomes (PDT)", 3.0]]
  },
  nigeria: {
    basis: "2023 presidential election, national vote share. The next general election is expected in early 2027.",
    parties: [["APC", 36.6], ["PDP", 29.1], ["Labour Party", 25.4], ["NNPP", 6.4]]
  },
  germany: {
    basis: "February 2025 federal election, party-list vote. Later polls show the CDU/CSU and AfD in a close race.",
    parties: [["CDU/CSU", 28.5], ["AfD", 20.8], ["SPD", 16.4], ["Greens", 11.6], ["Die Linke", 8.8], ["BSW", 5.0], ["FDP", 4.3]]
  }
};

window.EVENTS = {
  china: [
    { when: "Early Mar 2027", t: "National People's Congress sets the 2027 growth target and budget", d: "Annual session where Beijing announces its GDP target, deficit and policy priorities.", q: "China GDP growth 2027", must: "china;gdp;2027" },
    { when: "Aug 1, 2027", t: "People's Liberation Army centenary", d: "A symbolic military milestone. Military readiness around Taiwan is watched closely.", q: "China invade Taiwan", must: "china|chinese;taiwan" },
    { when: "Autumn 2027 (expected)", t: "21st Communist Party Congress", d: "Five-yearly congress that sets the Party leadership line-up and top priorities.", q: "Xi Jinping out", must: "xi jinping;out|step down|resign|congress|leave" },
    { when: "Ongoing through 2027", t: "US–China tariffs and export-control talks", d: "Tariff truces and chip and rare-earth controls are renegotiated repeatedly.", q: "US China trade deal", must: "china;tariff|trade" }
  ],
  usa: [
    { when: "Jan 3, 2027", t: "New Congress convenes after the November 2026 midterms", d: "Sets the balance of power for budgets, confirmations and oversight for two years.", q: "Senate control 2027", must: "senate|house" },
    { when: "8 meetings in 2027, the first in late January", t: "Federal Reserve rate decisions (8 meetings)", d: "Each FOMC meeting sets the policy rate; markets also price the path of cuts or hikes.", q: "Fed interest rate decision", must: "fed;rate" },
    { when: "By end of June 2027", t: "Supreme Court term ends with major rulings", d: "Decisions on executive power, tariffs and other major cases are typically released by late June.", q: "Supreme Court Trump", must: "supreme court;trump|tariff|scotus|u.s.|united states" },
    { when: "Sep 30, 2027", t: "Federal funding deadline for FY2028", d: "Failure to pass spending bills or a stopgap risks a government shutdown.", q: "government shutdown", must: "government shutdown|federal shutdown" }
  ],
  russia: [
    { when: "Rolling through 2027", t: "Russia–Ukraine ceasefire or peace deal", d: "Negotiations, battlefield changes and sanctions relief are the central drivers of risk.", q: "Russia Ukraine ceasefire", must: "ukraine;ceasefire|peace" },
    { when: "Jan 31 and Jul 31, 2027", t: "EU sanctions renewals on Russia (every six months)", d: "Unanimous EU approval is needed; a veto would lift parts of the sanctions regime.", q: "Russia sanctions", must: "russia;sanction" },
    { when: "2027", t: "Putin remains president", d: "The next presidential election is in 2030, but health and elite stability are watched.", q: "Putin out as president", must: "putin" },
    { when: "Roughly every 6 weeks", t: "Central Bank of Russia key-rate decisions", d: "Rates have been very high to contain wartime inflation; cuts depend on inflation easing.", q: "Russia central bank key rate", must: "russia;rate" }
  ],
  japan: [
    { when: "Apr 2027", t: "Unified local elections", d: "Nationwide test of party strength that often shapes leadership debates.", q: "Japan election", must: "japan;election" },
    { when: "8 meetings in 2027", t: "Bank of Japan rate decisions", d: "Gradual rate hikes shape the yen and the cost of Japan's large public debt.", q: "Bank of Japan rate hike", must: "bank of japan|boj" },
    { when: "Any time before Oct 2028", t: "Possible snap lower-house election", d: "The prime minister can dissolve the lower house to seek a fresh mandate.", q: "Japan snap election", must: "japan;snap|election" },
    { when: "2027", t: "Japan–China relations and regional security", d: "Military incidents and trade restrictions affect the outlook.", q: "China Japan military clash", must: "china;japan" }
  ],
  france: [
    { when: "Apr 2027 (1st round), May 2027 (runoff)", t: "Presidential election", d: "The incumbent is term-limited, so the race is open; the center, left, right and the National Rally are all competing.", q: "French presidential election", must: "french|france;president" },
    { when: "Autumn 2026 – 2027", t: "Budget votes and government survival", d: "A government can fall in a no-confidence vote over the budget, as has happened before.", q: "France government collapse", must: "france|french;government|prime minister" },
    { when: "2027", t: "Credit rating reviews", d: "Agencies review France's deficit and debt path several times a year.", q: "France credit rating downgrade", must: "france;rating|downgrade" }
  ],
  india: [
    { when: "Feb–Mar 2027", t: "State elections: Uttar Pradesh, Punjab, Uttarakhand, Goa, Manipur", d: "Uttar Pradesh, India's largest state, is the biggest prize ahead of the 2029 national election.", q: "Uttar Pradesh election", must: "uttar pradesh|india;election" },
    { when: "Jul 2027", t: "Presidential election", d: "The President is chosen by an electoral college of national and state legislators; the incumbent's term ends in July 2027.", q: "India presidential election", must: "india;president" },
    { when: "6 meetings in 2027", t: "Reserve Bank of India rate decisions", d: "Rate path depends on inflation and growth.", q: "RBI rate cut", must: "rbi|reserve bank of india" },
    { when: "2027", t: "India–US trade agreement", d: "Tariff levels and market-access terms are under negotiation.", q: "India US trade deal", must: "india;trade|tariff" }
  ],
  uk: [
    { when: "May 2027", t: "English local elections", d: "A major test for Labour, Reform UK, the Conservatives and the Greens.", q: "UK local elections", must: "uk|united kingdom|british;local" },
    { when: "8 meetings in 2027", t: "Bank of England rate decisions", d: "Rate cuts depend on inflation and wage growth.", q: "Bank of England interest rate", must: "bank of england|boe" },
    { when: "Spring and autumn 2027", t: "Budget and spending announcements", d: "Tax and borrowing decisions that move gilt yields and household finances.", q: "UK budget", must: "uk|british;budget" },
    { when: "Any time", t: "Prime minister's leadership", d: "Leadership challenges and the polls shape the political outlook; the next general election is due by 2029.", q: "Starmer out as prime minister", must: "starmer" }
  ],
  brazil: [
    { when: "Jan 1, 2027", t: "Presidential inauguration", d: "The winner of the October 2026 election takes office for a four-year term.", q: "Brazil president inauguration", must: "brazil;inaugur|sworn" },
    { when: "8 meetings in 2027", t: "Central bank (Copom) Selic rate decisions", d: "Brazil's policy rate is among the highest of large economies.", q: "Brazil Selic rate", must: "brazil;selic|rate" },
    { when: "2027", t: "Fiscal framework and budget compliance", d: "Spending-rule credibility drives interest rates and the real.", q: "Brazil fiscal", must: "brazil;fiscal|budget" }
  ],
  nigeria: [
    { when: "Early 2027 (per INEC timetable)", t: "General elections: president and National Assembly", d: "Followed by governorship races. Check INEC for the final dates.", q: "Nigeria presidential election", must: "nigeria;president" },
    { when: "Roughly every 2 months", t: "Central Bank of Nigeria rate decisions", d: "Inflation and the naira drive policy.", q: "Nigeria interest rate", must: "nigeria;rate" },
    { when: "Monthly", t: "OPEC+ output decisions", d: "Quotas affect Nigeria's oil revenue.", q: "OPEC production", must: "opec" }
  ],
  germany: [
    { when: "Mar 2027 (expected)", t: "Saarland state election", d: "First of several 2027 state tests for the governing coalition and the AfD.", q: "Germany state election AfD", must: "germany|german|afd;election" },
    { when: "May 2027 (expected)", t: "Schleswig-Holstein, North Rhine-Westphalia and Bremen elections", d: "North Rhine-Westphalia is Germany's most populous state.", q: "North Rhine-Westphalia election", must: "north rhine|nrw|germany;election" },
    { when: "2027", t: "Federal coalition stability", d: "Disputes over budgets, migration and welfare could strain the governing coalition.", q: "Germany coalition collapse", must: "germany|german;coalition|chancellor" },
    { when: "2027", t: "Defense and infrastructure spending decisions", d: "Exemptions from the debt brake mean large new borrowing for defense and infrastructure.", q: "Germany defense spending", must: "germany;defense|defence" }
  ]
};
