export interface MarketIndicator {
  label: string;
  value: string | number;
  unit?: string;
  trend?: 'up' | 'down' | 'stable';
  change?: string;
  source: string;
}

export interface RegionData {
  region: string;
  vacancy: number;
  rent: number;
  netAbsorption: number;
  supply: number;
}

export interface Transaction {
  building: string;
  region: string;
  price: number; // in Billion KRW
  unitPrice: number; // in Million KRW per Pyung
  buyer: string;
  seller: string;
  date: string;
}

export const MACRO_INDICATORS: MarketIndicator[] = [
  { label: 'GDP 성장률 전망 (2026F)', value: 1.8, unit: '%', trend: 'up', change: '+0.8%', source: '한국은행/Savills' },
  { label: '소비자물가 전망 (2026F)', value: 2.1, unit: '%', trend: 'down', change: '-0.2%', source: '한국은행/CBRE' },
  { label: '기준금리', value: 2.50, unit: '%', trend: 'stable', source: '한국은행' },
  { label: 'KORIBOR (3M)', value: 2.77, unit: '%', trend: 'down', source: 'CBRE' },
];

export const OFFICE_MARKET_KPI: MarketIndicator[] = [
  { label: '서울 프라임 공실률', value: 4.0, unit: '%', trend: 'up', change: '0.4pp', source: 'Savills Q1 2026' },
  { label: '평균 임대료 (프라임)', value: 128200, unit: '원/평', trend: 'up', change: '4.1%', source: 'Savills Q1 2026' },
  { label: '시장 캡레이트 (Cap Rate)', value: 4.3, unit: '%', trend: 'down', change: '-14bps', source: 'CBRE/Savills' },
  { label: '거래 규모 (26 1Q)', value: 3.0, unit: '조 원', trend: 'down', change: '-52%', source: 'Colliers/Genstar' },
];

export const REGIONAL_OFFICE_DATA: RegionData[] = [
  { region: '도심 (CBD)', vacancy: 5.5, rent: 133300, netAbsorption: -22100, supply: 91200 },
  { region: '강남 (GBD)', vacancy: 1.7, rent: 131300, netAbsorption: 1800, supply: 23100 },
  { region: '여의도 (YBD)', vacancy: 4.4, rent: 112900, netAbsorption: -6600, supply: 0 },
];

export const RECENT_TRANSACTIONS: Transaction[] = [
  { building: '서울스퀘어', region: 'CBD', price: 1285, unitPrice: 32.0, buyer: '한투리얼에셋', seller: 'ARA코리아', date: '2026 Q1' },
  { building: 'K-파이낸스타워', region: 'CBD', price: 220, unitPrice: 46.1, buyer: 'MDM자산운용', seller: '케펠', date: '2026 Q1' },
  { building: '에티버스타워', region: 'CBD', price: 264.7, unitPrice: 22.7, buyer: '코람코', seller: '캡스톤', date: '2026 Q1' },
  { building: '케이스퀘어 강남 II', region: 'GBD', price: 355, unitPrice: 53.4, buyer: '한웰 (다이소)', seller: '코람코', date: '2026 Q1' },
  { building: '휴맥스빌리지', region: 'BBD', price: 280, unitPrice: 20.7, buyer: '한화비전', seller: '한국토지신탁', date: '2026 Q1' },
];

export const SUPPLY_PIPELINE = [
  { year: '16-20년 평균', supply: 340000 },
  { year: '2021', supply: 180000 },
  { year: '2022', supply: 120000 },
  { year: '2023', supply: 130000 },
  { year: '2024', supply: 140000 },
  { year: '2025', supply: 110000 },
  { year: '2026F', supply: 240000 },
];

export const VACANCY_TREND = [
  { quarter: '22 4Q', CBD: 1.9, GBD: 2.4, YBD: 3.4, Seoul: 2.4 },
  { quarter: '23 1Q', CBD: 3.7, GBD: 1.2, YBD: 1.5, Seoul: 2.3 },
  { quarter: '23 2Q', CBD: 3.4, GBD: 1.0, YBD: 1.2, Seoul: 2.1 },
  { quarter: '23 3Q', CBD: 6.0, GBD: 2.6, YBD: 4.1, Seoul: 4.3 },
  { quarter: '24 1Q', CBD: 4.5, GBD: 2.2, YBD: 3.3, Seoul: 3.3 },
  { quarter: '24 4Q', CBD: 4.1, GBD: 1.8, YBD: 2.5, Seoul: 3.1 },
  { quarter: '25 1Q', CBD: 5.5, GBD: 1.7, YBD: 4.4, Seoul: 4.0 },
];
