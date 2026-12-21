// Coverage amount rate data, ALL FIGURES VERIFIED from SJL's CompuLife quote engine
// (cqsl.cgi, UserLocation 2825), pulled 2026-08-13. Never replace with third-party data.
// Spec: 20-yr level term, Preferred Plus (PP), non-smoker, Texas rates.
// $500K column = existing verified table (2026-08-05); $250K/$1M pulled 2026-08-13.
export interface CoverageRateRow {
  age: number;
  sex: "M" | "F";
  c250k: number;  // verified monthly, $250K 20-yr term
  c500k: number;  // verified monthly, $500K 20-yr term
  c1m: number;    // verified monthly, $1M 20-yr term
}

export const coverageRates: CoverageRateRow[] = [
  { age: 30, sex: "M", c250k: 12.48, c500k: 18.38, c1m: 28.88 },
  { age: 30, sex: "F", c250k: 10.77, c500k: 15.76, c1m: 22.76 },
  { age: 40, sex: "M", c250k: 16.63, c500k: 26.7, c1m: 46.38 },
  { age: 40, sex: "F", c250k: 15.05, c500k: 24.07, c1m: 39.9 },
  { age: 50, sex: "M", c250k: 38.73, c500k: 70.01, c1m: 129.51 },
  { age: 50, sex: "F", c250k: 30.3, c500k: 55.13, c1m: 97.13 },
];
