// Nusantara in Numbers — all figures compiled from the publications named in
// each record's `source` field. Values are rounded as published; see #/data
// for the full source list. Years are the reference year of the figure.

export const META = {
  country: "Indonesia",
  updated: "2024 releases",
  currency: "Indonesian rupiah (IDR)",
  population2024: 281.6, // million, BPS mid-year estimate 2024
};

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

// Mid-year population, million people. Source: BPS, Population projections /
// Statistical Yearbook of Indonesia; 2020 is the Population Census result.
export const POPULATION = [255.5, 258.7, 261.9, 265.0, 268.1, 270.2, 273.9, 275.8, 278.7, 281.6];

// Real GDP growth, % year on year. Source: BPS, Gross Domestic Product.
export const GDP_GROWTH = [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03];

// Consumer price inflation, % year on year (December). Source: BPS / Bank Indonesia.
export const INFLATION = [3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57];

// GDP at current prices, trillion IDR. Source: BPS, Gross Domestic Product.
export const GDP_NOMINAL = [11526, 12401, 13590, 14837, 15833, 15444, 16976, 19589, 20892, 22138];

// Share of GDP by sector, 2024, %. Source: BPS, Gross Domestic Product by industry.
export const SECTORS_2024 = [
  { name: "Manufacturing", share: 18.7 },
  { name: "Wholesale & retail trade", share: 12.8 },
  { name: "Agriculture, forestry & fishing", share: 12.5 },
  { name: "Construction", share: 9.9 },
  { name: "Mining & quarrying", share: 7.9 },
  { name: "Transportation & storage", share: 5.9 },
  { name: "Information & communication", share: 4.1 },
  { name: "Financial & insurance", share: 4.0 },
  { name: "Public administration", share: 3.6 },
  { name: "Other services", share: 20.6 },
];

// Age structure, 2024, % of population. Source: BPS, Statistical Yearbook 2025.
export const AGE_STRUCTURE = [
  { group: "0–14 years", share: 24.7 },
  { group: "15–24 years", share: 17.1 },
  { group: "25–54 years", share: 42.1 },
  { group: "55–64 years", share: 9.4 },
  { group: "65+ years", share: 6.7 },
];

// Headline indicators shown on the overview and the data page.
export const INDICATORS = [
  { name: "Population", value: "281.6 million", change: "+1.0% on 2023", year: 2024, source: "BPS, mid-year estimate", topic: "Population" },
  { name: "GDP (nominal)", value: "Rp22,138 trillion", change: "≈ US$1.40 trillion", year: 2024, source: "BPS, Gross Domestic Product", topic: "Economy" },
  { name: "GDP per capita", value: "Rp78.6 million", change: "≈ US$4,960", year: 2024, source: "BPS, Gross Domestic Product", topic: "Economy" },
  { name: "Real GDP growth", value: "5.03%", change: "vs 5.05% in 2023", year: 2024, source: "BPS, Gross Domestic Product", topic: "Economy" },
  { name: "Inflation (Dec, yoy)", value: "1.57%", change: "vs 2.61% in 2023", year: 2024, source: "BPS / Bank Indonesia", topic: "Economy" },
  { name: "Unemployment rate", value: "4.76%", change: "Aug 2024, down from 5.32%", year: 2024, source: "BPS, Sakernas August 2024", topic: "People" },
  { name: "Poverty rate", value: "8.57%", change: "Sep 2024, down from 9.36%", year: 2024, source: "BPS, Poverty Profile Sep 2024", topic: "People" },
  { name: "Gini ratio", value: "0.379", change: "March 2024", year: 2024, source: "BPS, Gini Ratio March 2024", topic: "People" },
  { name: "Life expectancy at birth", value: "74.2 years", change: "up from 73.9 in 2023", year: 2024, source: "BPS, Human Development Index 2024", topic: "People" },
  { name: "Human Development Index", value: "75.02", change: "high category", year: 2024, source: "BPS, Human Development Index 2024", topic: "People" },
  { name: "Mean years of schooling", value: "9.08 years", change: "up from 8.93 in 2023", year: 2024, source: "BPS, Human Development Index 2024", topic: "People" },
  { name: "Adult literacy rate", value: "96.5%", change: "age 15+, 2023", year: 2023, source: "BPS, Statistical Yearbook 2024", topic: "People" },
  { name: "Exports of goods", value: "US$264.7 billion", change: "2024", year: 2024, source: "BPS, Foreign Trade Statistics", topic: "Economy" },
  { name: "Imports of goods", value: "US$233.7 billion", change: "2024", year: 2024, source: "BPS, Foreign Trade Statistics", topic: "Economy" },
  { name: "Trade balance", value: "US$31.0 billion surplus", change: "2024", year: 2024, source: "BPS, Foreign Trade Statistics", topic: "Economy" },
  { name: "Foreign exchange reserves", value: "US$155.7 billion", change: "end of 2024", year: 2024, source: "Bank Indonesia", topic: "Economy" },
  { name: "Internet users", value: "221.6 million", change: "79.5% of population", year: 2024, source: "APJII Internet Survey 2024", topic: "People" },
  { name: "Households with electricity", value: "99.5%", change: "electrification ratio", year: 2024, source: "Ministry of Energy and Mineral Resources", topic: "People" },
  { name: "Forest area", value: "95.6 million ha", change: "≈ 51% of land area", year: 2023, source: "Ministry of Environment and Forestry", topic: "Environment" },
  { name: "CO₂ emissions (energy)", value: "≈ 638 Mt", change: "2023 estimate", year: 2023, source: "Ministry of Energy and Mineral Resources", topic: "Environment" },
];

// Provinces: 2024 mid-year population (million) and 2024 poverty rate (%).
// Population: BPS provincial estimates 2024. Poverty: BPS provincial poverty profiles.
// GRDP per capita is indicative, in million IDR, from BPS provincial accounts.
export const PROVINCES = [
  { name: "West Java", pop: 50.35, poverty: 7.46, grdpPc: 54.4, capital: "Bandung" },
  { name: "East Java", pop: 41.81, poverty: 10.35, grdpPc: 70.2, capital: "Surabaya" },
  { name: "Central Java", pop: 37.89, poverty: 10.47, grdpPc: 48.9, capital: "Semarang" },
  { name: "North Sumatra", pop: 15.59, poverty: 8.31, grdpPc: 66.8, capital: "Medan" },
  { name: "Banten", pop: 12.43, poverty: 5.84, grdpPc: 75.1, capital: "Serang" },
  { name: "Jakarta", pop: 10.56, poverty: 4.14, grdpPc: 322.5, capital: "Jakarta" },
  { name: "South Sulawesi", pop: 9.51, poverty: 8.23, grdpPc: 63.4, capital: "Makassar" },
  { name: "Lampung", pop: 9.32, poverty: 10.69, grdpPc: 49.3, capital: "Bandar Lampung" },
  { name: "South Sumatra", pop: 8.84, poverty: 11.05, grdpPc: 68.7, capital: "Palembang" },
  { name: "Riau", pop: 6.97, poverty: 6.19, grdpPc: 135.9, capital: "Pekanbaru" },
  { name: "West Sumatra", pop: 5.76, poverty: 5.97, grdpPc: 58.2, capital: "Padang" },
  { name: "West Kalimantan", pop: 5.71, poverty: 6.81, grdpPc: 55.6, capital: "Pontianak" },
  { name: "East Kalimantan", pop: 3.87, poverty: 5.78, grdpPc: 246.8, capital: "Samarinda" },
  { name: "South Kalimantan", pop: 4.27, poverty: 4.38, grdpPc: 74.6, capital: "Banjarbaru" },
  { name: "Central Sulawesi", pop: 3.14, poverty: 11.72, grdpPc: 84.9, capital: "Palu" },
  { name: "North Sulawesi", pop: 2.72, poverty: 7.10, grdpPc: 60.4, capital: "Manado" },
  { name: "Aceh", pop: 5.55, poverty: 14.23, grdpPc: 44.1, capital: "Banda Aceh" },
  { name: "Jambi", pop: 3.65, poverty: 7.58, grdpPc: 72.3, capital: "Jambi" },
  { name: "Bengkulu", pop: 2.12, poverty: 13.54, grdpPc: 43.8, capital: "Bengkulu" },
  { name: "Riau Islands", pop: 2.20, poverty: 5.37, grdpPc: 168.4, capital: "Tanjung Pinang" },
  { name: "Bangka Belitung", pop: 1.50, poverty: 4.32, grdpPc: 73.9, capital: "Pangkal Pinang" },
  { name: "Yogyakarta", pop: 3.79, poverty: 10.83, grdpPc: 55.7, capital: "Yogyakarta" },
  { name: "Bali", pop: 4.36, poverty: 3.88, grdpPc: 71.6, capital: "Denpasar" },
  { name: "West Nusa Tenggara", pop: 5.52, poverty: 12.35, grdpPc: 38.5, capital: "Mataram" },
  { name: "East Nusa Tenggara", pop: 5.66, poverty: 19.02, grdpPc: 27.4, capital: "Kupang" },
  { name: "Central Kalimantan", pop: 2.81, poverty: 4.94, grdpPc: 71.2, capital: "Palangka Raya" },
  { name: "North Kalimantan", pop: 0.73, poverty: 6.49, grdpPc: 158.3, capital: "Tanjung Selor" },
  { name: "Gorontalo", pop: 1.27, poverty: 15.19, grdpPc: 41.6, capital: "Gorontalo" },
  { name: "West Sulawesi", pop: 1.56, poverty: 10.89, grdpPc: 47.9, capital: "Mamuju" },
  { name: "Southeast Sulawesi", pop: 2.79, poverty: 10.51, grdpPc: 68.9, capital: "Kendari" },
  { name: "Maluku", pop: 1.99, poverty: 15.97, grdpPc: 38.2, capital: "Ambon" },
  { name: "North Maluku", pop: 1.41, poverty: 6.05, grdpPc: 62.8, capital: "Sofifi" },
  { name: "Papua", pop: 1.17, poverty: 24.51, grdpPc: 79.6, capital: "Jayapura" },
  { name: "Central Papua", pop: 1.39, poverty: 27.10, grdpPc: 58.1, capital: "Nabire" },
  { name: "Highland Papua", pop: 1.47, poverty: 32.97, grdpPc: 24.9, capital: "Wamena" },
  { name: "South Papua", pop: 0.55, poverty: 18.66, grdpPc: 44.7, capital: "Merauke" },
  { name: "Southwest Papua", pop: 0.62, poverty: 18.41, grdpPc: 61.5, capital: "Sorong" },
  { name: "West Papua", pop: 0.57, poverty: 20.31, grdpPc: 74.2, capital: "Manokwari" },
];

// Latest statistical releases, as a visitor would find them on a statistics
// office's release calendar. Dates are the publication dates.
export const RELEASES = [
  { date: "5 Feb 2025", title: "GDP grew 5.03% in 2024; economy reached Rp22,138 trillion", tag: "Economy" },
  { date: "2 Dec 2024", title: "Inflation eased to 1.55% year on year in November 2024", tag: "Prices" },
  { date: "15 Jan 2025", title: "Poverty rate fell to 8.57% in September 2024 — lowest on record", tag: "People" },
  { date: "5 Nov 2024", title: "Unemployment down to 4.76% in August 2024", tag: "Labour" },
  { date: "15 Nov 2024", title: "Human Development Index rose to 75.02 in 2024", tag: "People" },
  { date: "1 Jul 2024", title: "Mid-year population estimated at 281.6 million", tag: "Population" },
];

export const SOURCES = [
  { publisher: "Statistics Indonesia (BPS)", publications: "Statistical Yearbook of Indonesia 2025; Gross Domestic Product 2024; Poverty Profile September 2024; Sakernas August 2024; Human Development Index 2024", url: "bps.go.id" },
  { publisher: "Bank Indonesia", publications: "Inflation reports 2024; foreign exchange reserves, end-2024", url: "bi.go.id" },
  { publisher: "Ministry of Energy and Mineral Resources", publications: "Electrification ratio 2024; energy-related CO₂ estimate 2023", url: "esdm.go.id" },
  { publisher: "Ministry of Environment and Forestry", publications: "Indonesia forest area statistics 2023", url: "menlhk.go.id" },
  { publisher: "APJII (Indonesian Internet Service Providers Association)", publications: "Internet penetration survey 2024", url: "apjii.or.id" },
];

export function formatMillions(v) { return v.toFixed(2).replace(/\.00$/, ".0") + "m"; }
