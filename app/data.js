// Indonesia national statistics — every figure carries its source and year.
// Primary sources: World Bank World Development Indicators (WDI), BPS-Statistics
// Indonesia (BPS), Bank Indonesia. Figures checked 28 Nov 2026. Where BPS and the
// World Bank differ (e.g. population), both are shown and labelled, never merged.

export const META = {
  country: 'Indonesia',
  updated: '28 November 2026',
  note: 'All figures are published statistics, not estimates made for this site.',
};

export const HEADLINE = [
  { label: 'Population', value: '283.5m', sub: '2024 · World Bank WDI', href: '#/people', change: '+0.8% on 2023' },
  { label: 'GDP', value: '$1.40tn', sub: '2024 · World Bank WDI', href: '#/economy', change: '+5.03% real growth' },
  { label: 'GDP per capita', value: '$4,925', sub: '2024 · World Bank WDI', href: '#/economy', change: '$5,060 in 2025' },
  { label: 'Life expectancy', value: '71.3 yrs', sub: '2024 · World Bank WDI', href: '#/people', change: 'at birth' },
  { label: 'Unemployment', value: '4.76%', sub: 'Feb 2025 · BPS Sakernas', href: '#/labour', change: '7.28m people' },
  { label: 'Poverty rate', value: '8.47%', sub: 'Mar 2025 · BPS', href: '#/labour', change: '23.85m people' },
];

// Annual series, World Bank WDI (population SP.POP.TOTL; GDP NY.GDP.MKTP.CD;
// GDP per capita NY.GDP.PCAP.CD; GDP growth NY.GDP.MKTP.KD.ZG).
export const SERIES = {
  population: [
    { year: 2015, value: 261.80 }, { year: 2016, value: 264.50 }, { year: 2017, value: 267.07 },
    { year: 2018, value: 269.60 }, { year: 2019, value: 272.10 }, { year: 2020, value: 274.39 },
    { year: 2021, value: 276.76 }, { year: 2022, value: 278.83 }, { year: 2023, value: 281.19 },
    { year: 2024, value: 283.49 },
  ],
  gdp: [
    { year: 2015, value: 860.9 }, { year: 2016, value: 931.9 }, { year: 2017, value: 1015.6 },
    { year: 2018, value: 1042.2 }, { year: 2019, value: 1119.1 }, { year: 2020, value: 1059.6 },
    { year: 2021, value: 1186.1 }, { year: 2022, value: 1319.1 }, { year: 2023, value: 1371.2 },
    { year: 2024, value: 1396.3 },
  ],
  gdpPerCapita: [
    { year: 2015, value: 3288 }, { year: 2016, value: 3523 }, { year: 2017, value: 3803 },
    { year: 2018, value: 3866 }, { year: 2019, value: 4113 }, { year: 2020, value: 3861 },
    { year: 2021, value: 4286 }, { year: 2022, value: 4731 }, { year: 2023, value: 4876 },
    { year: 2024, value: 4925 },
  ],
  gdpGrowth: [
    { year: 2015, value: 4.88 }, { year: 2016, value: 5.03 }, { year: 2017, value: 5.07 },
    { year: 2018, value: 5.17 }, { year: 2019, value: 5.02 }, { year: 2020, value: -2.07 },
    { year: 2021, value: 3.70 }, { year: 2022, value: 5.31 }, { year: 2023, value: 5.05 },
    { year: 2024, value: 5.03 },
  ],
};

// Largest provinces, BPS mid-year population projection 2024 (millions).
export const PROVINCES = [
  { name: 'West Java', pop: 49.94, share: 17.7 },
  { name: 'East Java', pop: 41.81, share: 14.8 },
  { name: 'Central Java', pop: 37.89, share: 13.4 },
  { name: 'North Sumatra', pop: 15.59, share: 5.5 },
  { name: 'Banten', pop: 12.43, share: 4.4 },
  { name: 'Jakarta', pop: 10.56, share: 3.7 },
  { name: 'South Sulawesi', pop: 9.42, share: 3.3 },
  { name: 'Lampung', pop: 9.42, share: 3.3 },
];

// Searchable indicator index: every row links to its section.
export const INDICATORS = [
  { name: 'Population, total', value: '283.5 million', year: 2024, source: 'World Bank WDI', topic: 'People', href: '#/people' },
  { name: 'Population (BPS mid-year projection)', value: '281.6 million', year: 2024, source: 'BPS', topic: 'People', href: '#/people' },
  { name: 'Urban population share', value: '59.2%', year: 2024, source: 'World Bank WDI', topic: 'People', href: '#/people' },
  { name: 'Life expectancy at birth', value: '71.3 years', year: 2024, source: 'World Bank WDI', topic: 'People', href: '#/people' },
  { name: 'Human Development Index (BPS)', value: '75.02', year: 2024, source: 'BPS', topic: 'People', href: '#/people' },
  { name: 'Internet users', value: '221.6 million (79.5%)', year: 2024, source: 'APJII', topic: 'People', href: '#/people' },
  { name: 'GDP (current US$)', value: '$1,396.3 billion', year: 2024, source: 'World Bank WDI', topic: 'Economy', href: '#/economy' },
  { name: 'GDP per capita (current US$)', value: '$4,925', year: 2024, source: 'World Bank WDI', topic: 'Economy', href: '#/economy' },
  { name: 'GDP per capita (PPP)', value: '$16,515', year: 2024, source: 'World Bank WDI', topic: 'Economy', href: '#/economy' },
  { name: 'Real GDP growth', value: '5.03%', year: 2024, source: 'World Bank WDI / BPS', topic: 'Economy', href: '#/economy' },
  { name: 'Consumer price inflation', value: '1.57%', year: 2024, source: 'BPS', topic: 'Economy', href: '#/economy' },
  { name: 'Open unemployment rate (TPT)', value: '4.76%', year: 'Feb 2025', source: 'BPS Sakernas', topic: 'Labour', href: '#/labour' },
  { name: 'Labour force', value: '153.05 million', year: 'Feb 2025', source: 'BPS Sakernas', topic: 'Labour', href: '#/labour' },
  { name: 'Unemployed people', value: '7.28 million', year: 'Feb 2025', source: 'BPS Sakernas', topic: 'Labour', href: '#/labour' },
  { name: 'Informal workers', value: '59.40% of employed', year: 'Feb 2025', source: 'BPS Sakernas', topic: 'Labour', href: '#/labour' },
  { name: 'Poverty rate', value: '8.47%', year: 'Mar 2025', source: 'BPS', topic: 'Labour', href: '#/labour' },
  { name: 'People in poverty', value: '23.85 million', year: 'Mar 2025', source: 'BPS', topic: 'Labour', href: '#/labour' },
  { name: 'Poverty line', value: 'Rp 609,160 / person / month', year: 'Mar 2025', source: 'BPS', topic: 'Labour', href: '#/labour' },
  { name: 'Poverty rate (latest)', value: '8.25%', year: 'Sep 2025', source: 'BPS', topic: 'Labour', href: '#/labour' },
  { name: 'Gini ratio', value: '0.375', year: 'Mar 2025', source: 'BPS', topic: 'Labour', href: '#/labour' },
];

export const SOURCES = [
  { name: 'BPS — Statistics Indonesia', what: 'Population projections, poverty, unemployment (Sakernas), inflation, Human Development Index.', url: 'bps.go.id' },
  { name: 'World Bank — World Development Indicators', what: 'Population (SP.POP.TOTL), GDP (NY.GDP.MKTP.CD), GDP per capita (NY.GDP.PCAP.CD), life expectancy, urban share. CC BY-4.0.', url: 'data.worldbank.org' },
  { name: 'APJII — Indonesian Internet Service Providers Association', what: 'Internet penetration survey 2024: 221.56 million users, 79.5% of the population.', url: 'apjii.or.id' },
  { name: 'Bank Indonesia', what: 'Monetary and balance-of-payments statistics referenced in the economy notes.', url: 'bi.go.id' },
];

export const PAGES = [
  { hash: '#/', label: 'Overview' },
  { hash: '#/economy', label: 'Economy' },
  { hash: '#/people', label: 'People' },
  { hash: '#/regions', label: 'Regions' },
  { hash: '#/labour', label: 'Labour & poverty' },
  { hash: '#/sources', label: 'Sources & methods' },
];
