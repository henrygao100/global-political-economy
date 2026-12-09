// All tracked countries, grouped into the site's 11 regions.
// Row format: "ISO3 ISO2 Name". The 10 full-profile countries keep their original ids (see FULL_IDS).
// Placement notes: Western Europe = EU/EFTA/UK incl. the Nordics, Greece, Cyprus and Malta. Eastern Europe = the former
// communist bloc and Balkans, the Baltics, Russia, Ukraine, Belarus and the Caucasus. Central Asia is its own region (the five former Soviet 'stans'); Turkey under MENA;
// the Caribbean under Central America; Australia, NZ and the Pacific under East Asia.
window.REGIONS = ["North America", "Western Europe", "Eastern Europe", "Central Asia", "Central America", "South America", "MENA", "Sub-Saharan Africa", "East Asia", "South Asia", "Southeast Asia"];

window.FULL_IDS = { CHN: "china", USA: "usa", RUS: "russia", JPN: "japan", FRA: "france", IND: "india", GBR: "uk", BRA: "brazil", NGA: "nigeria", DEU: "germany" };

const RAW = {
  "North America": `USA US United States|CAN CA Canada|MEX MX Mexico`,
  "Central America": `GTM GT Guatemala|BLZ BZ Belize|HND HN Honduras|SLV SV El Salvador|NIC NI Nicaragua|CRI CR Costa Rica|PAN PA Panama|CUB CU Cuba|DOM DO Dominican Republic|HTI HT Haiti|JAM JM Jamaica|TTO TT Trinidad and Tobago|BHS BS The Bahamas|BRB BB Barbados`,
  "South America": `ARG AR Argentina|BOL BO Bolivia|BRA BR Brazil|CHL CL Chile|COL CO Colombia|ECU EC Ecuador|GUY GY Guyana|PRY PY Paraguay|PER PE Peru|SUR SR Suriname|URY UY Uruguay|VEN VE Venezuela`,
  "Western Europe": `AUT AT Austria|BEL BE Belgium|CYP CY Cyprus|DNK DK Denmark|FIN FI Finland|FRA FR France|DEU DE Germany|GRC GR Greece|ISL IS Iceland|IRL IE Ireland|ITA IT Italy|LUX LU Luxembourg|MLT MT Malta|NLD NL Netherlands|NOR NO Norway|PRT PT Portugal|ESP ES Spain|SWE SE Sweden|CHE CH Switzerland|GBR GB United Kingdom`,
  "Eastern Europe": `ALB AL Albania|BLR BY Belarus|BIH BA Bosnia and Herzegovina|BGR BG Bulgaria|HRV HR Croatia|CZE CZ Czechia|EST EE Estonia|HUN HU Hungary|LVA LV Latvia|LTU LT Lithuania|MDA MD Moldova|MNE ME Montenegro|MKD MK North Macedonia|POL PL Poland|ROU RO Romania|RUS RU Russia|SRB RS Serbia|SVK SK Slovakia|SVN SI Slovenia|UKR UA Ukraine|ARM AM Armenia|AZE AZ Azerbaijan|GEO GE Georgia`,
  "Central Asia": `KAZ KZ Kazakhstan|KGZ KG Kyrgyzstan|TJK TJ Tajikistan|TKM TM Turkmenistan|UZB UZ Uzbekistan`,
  "MENA": `DZA DZ Algeria|BHR BH Bahrain|EGY EG Egypt|IRN IR Iran|IRQ IQ Iraq|ISR IL Israel|JOR JO Jordan|KWT KW Kuwait|LBN LB Lebanon|LBY LY Libya|MAR MA Morocco|OMN OM Oman|QAT QA Qatar|SAU SA Saudi Arabia|SYR SY Syria|TUN TN Tunisia|TUR TR Türkiye|ARE AE United Arab Emirates|YEM YE Yemen`,
  "Sub-Saharan Africa": `AGO AO Angola|BEN BJ Benin|BWA BW Botswana|BFA BF Burkina Faso|BDI BI Burundi|CMR CM Cameroon|CPV CV Cabo Verde|CAF CF Central African Republic|TCD TD Chad|COM KM Comoros|COD CD DR Congo|COG CG Republic of Congo|CIV CI Côte d'Ivoire|GNQ GQ Equatorial Guinea|ERI ER Eritrea|SWZ SZ Eswatini|ETH ET Ethiopia|GAB GA Gabon|GMB GM The Gambia|GHA GH Ghana|GIN GN Guinea|GNB GW Guinea-Bissau|KEN KE Kenya|LSO LS Lesotho|LBR LR Liberia|MDG MG Madagascar|MWI MW Malawi|MLI ML Mali|MRT MR Mauritania|MUS MU Mauritius|MOZ MZ Mozambique|NAM NA Namibia|NER NE Niger|NGA NG Nigeria|RWA RW Rwanda|STP ST São Tomé and Príncipe|SEN SN Senegal|SYC SC Seychelles|SLE SL Sierra Leone|SOM SO Somalia|ZAF ZA South Africa|SSD SS South Sudan|SDN SD Sudan|TZA TZ Tanzania|TGO TG Togo|UGA UG Uganda|ZMB ZM Zambia|ZWE ZW Zimbabwe`,
  "East Asia": `CHN CN China|HKG HK Hong Kong|JPN JP Japan|KOR KR South Korea|MNG MN Mongolia|TWN TW Taiwan|AUS AU Australia|NZL NZ New Zealand|FJI FJ Fiji|PNG PG Papua New Guinea`,
  "South Asia": `AFG AF Afghanistan|BGD BD Bangladesh|BTN BT Bhutan|IND IN India|MDV MV Maldives|NPL NP Nepal|PAK PK Pakistan|LKA LK Sri Lanka`,
  "Southeast Asia": `BRN BN Brunei|KHM KH Cambodia|IDN ID Indonesia|LAO LA Laos|MYS MY Malaysia|MMR MM Myanmar|PHL PH Philippines|SGP SG Singapore|THA TH Thailand|TLS TL Timor-Leste|VNM VN Vietnam`
};

window.WORLD = Object.entries(RAW).flatMap(([region, s]) => s.split("|").map(row => {
  const [iso3, iso2, ...n] = row.split(" ");
  return { id: FULL_IDS[iso3] || iso3.toLowerCase(), iso3, code: iso2, name: n.join(" "), region };
}));
