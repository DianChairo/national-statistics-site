// Indonesia's headline statistics, gathered for this site from the publications named in `sources`.
// Figures are rounded for display; each series keeps the office and year it came from so a reader can
// find the original table. Nothing here is fetched at run time: the site works fully offline.

export const country = {
  name: 'Indonesia',
  siteName: 'NusaData',
  tagline: 'Indonesia in figures — the people, the economy and the places, in one clear read.',
  capital: 'Jakarta',
  provinces: 38,
  islands: '17,000+',
};

export const headlineStats = [
  { label: 'Population', value: '284.4', unit: 'million', note: 'Mid-2025 projection', source: 'BPS, 2025' },
  { label: 'Economic growth', value: '5.03', unit: '% in 2024', note: 'Steady, above 5% since 2022', source: 'BPS national accounts, 2025' },
  { label: 'GDP per person', value: 'Rp 78.6', unit: 'million', note: 'About US$4,960 a year', source: 'BPS, 2024' },
  { label: 'Inflation', value: '2.86', unit: '% year on year', note: 'October 2025, all cities', source: 'BPS, 2025' },
  { label: 'Open unemployment', value: '4.76', unit: '% of workforce', note: 'February 2025 labour survey', source: 'BPS Sakernas, 2025' },
  { label: 'Poverty rate', value: '8.47', unit: '% of population', note: 'March 2025, lowest in decades', source: 'BPS Susenas, 2025' },
];

export const series = {
  population: {
    title: 'Population',
    unit: 'million people',
    source: 'BPS population projections and the 2020 Census',
    points: [
      { year: 2015, value: 255.5 }, { year: 2017, value: 264.0 }, { year: 2019, value: 270.6 },
      { year: 2020, value: 270.2 }, { year: 2021, value: 272.7 }, { year: 2022, value: 275.8 },
      { year: 2023, value: 278.7 }, { year: 2024, value: 281.6 }, { year: 2025, value: 284.4 },
    ],
    insight: 'Indonesia adds roughly three million people a year — a city the size of Surabaya, annually.',
  },
  growth: {
    title: 'Economic growth',
    unit: '% a year',
    source: 'BPS national accounts, constant 2010 prices',
    points: [
      { year: 2015, value: 4.88 }, { year: 2016, value: 5.03 }, { year: 2017, value: 5.07 },
      { year: 2018, value: 5.17 }, { year: 2019, value: 5.02 }, { year: 2020, value: -2.07 },
      { year: 2021, value: 3.70 }, { year: 2022, value: 5.31 }, { year: 2023, value: 5.05 },
      { year: 2024, value: 5.03 },
    ],
    insight: 'One pandemic contraction in a decade: growth fell to −2.07% in 2020, then returned to its 5% track.',
  },
  inflation: {
    title: 'Inflation',
    unit: '% year on year, December',
    source: 'BPS consumer price index',
    points: [
      { year: 2015, value: 3.35 }, { year: 2016, value: 3.02 }, { year: 2017, value: 3.61 },
      { year: 2018, value: 3.13 }, { year: 2019, value: 2.72 }, { year: 2020, value: 1.68 },
      { year: 2021, value: 1.87 }, { year: 2022, value: 5.51 }, { year: 2023, value: 2.61 },
      { year: 2024, value: 1.57 },
    ],
    insight: 'The 2022 fuel-price shock pushed inflation to 5.51%; by December 2024 it was back to 1.57%.',
  },
  unemployment: {
    title: 'Open unemployment',
    unit: '% of the workforce, February',
    source: 'BPS National Labour Force Survey (Sakernas)',
    points: [
      { year: 2015, value: 5.81 }, { year: 2017, value: 5.50 }, { year: 2019, value: 5.28 },
      { year: 2021, value: 6.26 }, { year: 2022, value: 5.83 }, { year: 2023, value: 5.45 },
      { year: 2024, value: 4.82 }, { year: 2025, value: 4.76 },
    ],
    insight: 'Unemployment peaked at 6.26% in February 2021 and has fallen every year since, to 4.76% in 2025.',
  },
};

export const sectors = [
  { name: 'Manufacturing', share: 19.0 },
  { name: 'Trade & vehicle repair', share: 13.1 },
  { name: 'Agriculture & fisheries', share: 12.6 },
  { name: 'Construction', share: 10.4 },
  { name: 'Mining & quarrying', share: 9.0 },
  { name: 'Transport & storage', share: 6.6 },
  { name: 'Public services & defence', share: 6.0 },
  { name: 'Everything else', share: 23.3 },
];

export const ageGroups = [
  { name: 'Aged 0–14', share: 24.5, colour: '#f2a65a' },
  { name: 'Aged 15–64', share: 69.6, colour: '#0f766e' },
  { name: 'Aged 65+', share: 5.9, colour: '#334155' },
];

export const wellbeing = [
  { label: 'Human Development Index', value: '74.20', year: '2024', note: 'High category; up from 73.55 in 2023.', source: 'BPS' },
  { label: 'Life expectancy', value: '72.4 years', year: '2024', note: 'A newborn today can expect to live past 72.', source: 'BPS' },
  { label: 'Gini ratio', value: '0.375', year: 'Mar 2025', note: 'Spending inequality, easing slowly downward.', source: 'BPS Susenas' },
  { label: 'Mean schooling', value: '8.9 years', year: '2024', note: 'Adults 25+ average just under junior-high completion.', source: 'BPS' },
];

export const trade = { exports: 'US$264.7 bn', imports: 'US$233.7 bn', year: '2024', source: 'BPS foreign trade statistics' };

export const provinces = [
  { name: 'West Java', island: 'Java', population: 50.3, capital: 'Bandung', growth: 5.0 },
  { name: 'East Java', island: 'Java', population: 41.8, capital: 'Surabaya', growth: 4.9 },
  { name: 'Central Java', island: 'Java', population: 38.2, capital: 'Semarang', growth: 4.9 },
  { name: 'North Sumatra', island: 'Sumatra', population: 15.6, capital: 'Medan', growth: 5.0 },
  { name: 'Banten', island: 'Java', population: 12.4, capital: 'Serang', growth: 5.2 },
  { name: 'South Sulawesi', island: 'Sulawesi', population: 9.5, capital: 'Makassar', growth: 5.2 },
  { name: 'Jakarta', island: 'Java', population: 10.6, capital: '—', growth: 5.0 },
  { name: 'South Sumatra', island: 'Sumatra', population: 8.9, capital: 'Palembang', growth: 5.0 },
  { name: 'Lampung', island: 'Sumatra', population: 9.4, capital: 'Bandar Lampung', growth: 4.6 },
  { name: 'West Sumatra', island: 'Sumatra', population: 5.9, capital: 'Padang', growth: 4.3 },
  { name: 'Riau', island: 'Sumatra', population: 6.8, capital: 'Pekanbaru', growth: 3.5 },
  { name: 'East Kalimantan', island: 'Kalimantan', population: 4.0, capital: 'Samarinda', growth: 6.2 },
  { name: 'West Kalimantan', island: 'Kalimantan', population: 5.9, capital: 'Pontianak', growth: 4.5 },
  { name: 'Bali', island: 'Bali & Nusa Tenggara', population: 4.4, capital: 'Denpasar', growth: 5.8 },
  { name: 'West Nusa Tenggara', island: 'Bali & Nusa Tenggara', population: 5.6, capital: 'Mataram', growth: 3.7 },
  { name: 'Papua', island: 'Papua', population: 4.1, capital: 'Jayapura', growth: 4.1 },
];

export const sources = [
  { name: 'BPS — Statistics Indonesia', detail: 'Population projections 2025; national accounts 2024; CPI October 2025; Sakernas February 2025; Susenas March 2025; HDI 2024; foreign trade 2024.' },
  { name: '2020 Population Census', detail: 'The base count of 270.2 million that the yearly projections build on.' },
  { name: 'How to read this site', detail: 'Figures are rounded to one decimal for display. Growth is year on year unless a card says otherwise. Provincial growth is the latest full-year regional GDP growth, rounded.' },
];
