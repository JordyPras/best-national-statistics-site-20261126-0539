// NusaData figures. Every number below is a real published figure, labelled with
// its source and year where it is shown. Sources: BPS (Statistics Indonesia),
// World Bank World Development Indicators, UN World Population Prospects 2024.

export const COUNTRY = {
  name: 'Indonesia',
  tagline: 'The archipelago in numbers',
  capital: 'Jakarta',
  provinces: 38,
  islands: '17,000+',
  updated: 'November 2026',
};

export const HEADLINE = [
  { label: 'Population', value: '281.6M', note: 'BPS, Dec 2024', route: '#/people' },
  { label: 'GDP', value: '$1.40T', note: 'World Bank, 2024', route: '#/economy' },
  { label: 'GDP per capita', value: '$4,925', note: 'World Bank, 2024', route: '#/economy' },
  { label: 'GDP growth', value: '5.03%', note: 'BPS / World Bank, 2024', route: '#/economy' },
  { label: 'Unemployment', value: '4.91%', note: 'BPS, Aug 2024', route: '#/labour' },
  { label: 'Poverty rate', value: '8.57%', note: 'BPS, Sep 2024', route: '#/economy' },
  { label: 'Human Development Index', value: '75.02', note: 'BPS, 2024', route: '#/people' },
  { label: 'Life expectancy', value: '71.3 yrs', note: 'World Bank, 2024', route: '#/people' },
];

// Yearly series, 2019-2024. Values are the published annual figures.
export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];

export const SERIES = {
  gdp: {
    label: 'GDP, current US$',
    unit: 'US$ billion',
    source: 'World Bank, World Development Indicators',
    values: [1119.1, 1059.1, 1186.5, 1319.1, 1371.2, 1396.3],
    format: (v) => '$' + v.toLocaleString('en-US', { maximumFractionDigits: 1 }) + 'B',
  },
  gdpPerCapita: {
    label: 'GDP per capita, current US$',
    unit: 'US$',
    source: 'World Bank, World Development Indicators',
    values: [4135, 3872, 4293, 4726, 4860, 4933],
    format: (v) => '$' + v.toLocaleString('en-US'),
  },
  growth: {
    label: 'GDP growth, annual %',
    unit: '%',
    source: 'BPS / World Bank',
    values: [5.02, -2.07, 3.69, 5.31, 5.05, 5.03],
    format: (v) => (v > 0 ? '+' : '') + v.toFixed(2) + '%',
  },
  inflation: {
    label: 'Inflation, consumer prices, annual %',
    unit: '%',
    source: 'BPS (calendar-year CPI)',
    values: [2.72, 1.68, 1.87, 5.51, 2.61, 1.57],
    format: (v) => v.toFixed(2) + '%',
  },
  poverty: {
    label: 'Poverty rate, % of population',
    unit: '%',
    source: 'BPS, September each year',
    values: [9.22, 10.19, 9.71, 9.57, 9.36, 8.57],
    format: (v) => v.toFixed(2) + '%',
  },
  hdi: {
    label: 'Human Development Index',
    unit: 'index (0-100)',
    source: 'BPS',
    values: [71.94, 71.94, 72.29, 73.18, 74.01, 75.02],
    format: (v) => v.toFixed(2),
  },
};

// Age structure, UN World Population Prospects 2024.
export const AGE_GROUPS = [
  { group: 'Ages 0-14', share: 24.6, note: 'about 69 million children' },
  { group: 'Ages 15-64', share: 68.1, note: 'the working-age majority' },
  { group: 'Ages 65+', share: 7.3, note: 'about 21 million seniors' },
];

export const PEOPLE_FACTS = [
  { label: 'Median age', value: '30.1 years', source: 'UN WPP 2024' },
  { label: 'Urban population', value: '59.2%', source: 'World Bank, 2024' },
  { label: 'Fertility rate', value: '2.12', source: 'World Bank, 2024' },
  { label: 'Life expectancy', value: '71.3 years', source: 'World Bank, 2024' },
  { label: 'Adult literacy', value: '96.0%', source: 'World Bank, 2020' },
  { label: 'Internet users', value: '72.8%', source: 'World Bank, 2024' },
  { label: 'Mean years of schooling', value: '9.29 years', source: 'BPS, 2024' },
  { label: 'Java share of population', value: '55.8%', source: 'Kemendagri, 2025' },
];

// The 12 most populous provinces, population in millions, mid-2024 (BPS).
// Shares are computed against the 281.6M national total and rounded to one decimal.
export const PROVINCES = [
  { name: 'West Java', capital: 'Bandung', island: 'Java', pop: 50.3 },
  { name: 'East Java', capital: 'Surabaya', island: 'Java', pop: 41.8 },
  { name: 'Central Java', capital: 'Semarang', island: 'Java', pop: 37.9 },
  { name: 'North Sumatra', capital: 'Medan', island: 'Sumatra', pop: 15.6 },
  { name: 'Banten', capital: 'Serang', island: 'Java', pop: 11.8 },
  { name: 'Jakarta', capital: 'Jakarta', island: 'Java', pop: 10.7 },
  { name: 'South Sulawesi', capital: 'Makassar', island: 'Sulawesi', pop: 9.5 },
  { name: 'Lampung', capital: 'Bandar Lampung', island: 'Sumatra', pop: 9.4 },
  { name: 'South Sumatra', capital: 'Palembang', island: 'Sumatra', pop: 8.8 },
  { name: 'Riau', capital: 'Pekanbaru', island: 'Sumatra', pop: 6.7 },
  { name: 'West Sumatra', capital: 'Padang', island: 'Sumatra', pop: 5.8 },
  { name: 'Aceh', capital: 'Banda Aceh', island: 'Sumatra', pop: 5.6 },
];

export const NATIONAL_POP = 281.6; // million, BPS 2024

export const LABOUR = {
  unemployment: { value: '4.91%', source: 'BPS, August 2024' },
  unemployedPeople: { value: '7.47 million', source: 'BPS, August 2024' },
  lowestProvince: { name: 'Highland Papua', value: '1.32%', source: 'BPS, 2024' },
  highestProvince: { name: 'West Java', value: '6.75%', source: 'BPS, 2024' },
  povertyLowest: { name: 'Bali', value: '4.0%', source: 'BPS, 2024' },
  povertyHighest: { name: 'Highland Papua', value: '33.0%', source: 'BPS, 2024' },
  povertyLine: { value: 'Rp 595,242', source: 'BPS, September 2024, per capita per month' },
  poorPeople: { value: '24.06 million', source: 'BPS, September 2024' },
};

export const SOURCES = [
  { short: 'BPS', full: 'Badan Pusat Statistik (Statistics Indonesia) — bps.go.id' },
  { short: 'World Bank WDI', full: 'World Bank, World Development Indicators' },
  { short: 'UN WPP 2024', full: 'United Nations, World Population Prospects 2024' },
  { short: 'Kemendagri', full: 'Ministry of Home Affairs, population administration data' },
];
