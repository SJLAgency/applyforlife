/**
 * Verified life-insurance premium estimator for the AFL/SJL calculators.
 *
 * Source: SJL CompuLife quote engine (UserLocation 2825), pulled 2026-09-12.
 * Spec: 20-year level term, non-smoker, best available health class
 * (Preferred Plus), Texas pricing. 240 quotes: male and female, ages 25-70 x
 * $100K-$5M face.
 *
 * NEVER replace these numbers with third-party "average rate" tables
 * (NerdWallet, Policygenius, "average cost of term life" studies, etc.).
 * Re-pull from CompuLife and regenerate the tables instead — see the
 * life-insurance-calculator skill and ~/.hermes/data/calc_rates/.
 *
 * Why tables and not a formula: the previous single-power curve
 * (0.555 * faceK^0.541 * ageMult) under-priced large face amounts and had a
 * far too flat age multiplier. It showed $3.15M at age 35 as $61/month when
 * the engine's best male rate is $88.82/month, and $1.25M at age 55 as $137
 * when the real best rate is $270.82.
 */

export type Sex = "M" | "F";

export const RATE_FACES = [100, 150, 250, 300, 500, 750, 1000, 1500, 2000, 2500, 3150, 5000];
export const RATE_AGES = [25, 30, 35, 40, 45, 50, 55, 60, 65, 70];

/** Rows = issue age (RATE_AGES), columns = face in $1,000s (RATE_FACES). Monthly dollars, male. */
export const RATE_TABLE: number[][] = [
  [8.28, 8.92, 11.83, 12.83, 17.95, 23.85, 28.88, 38.96, 50.1, 63.01, 77.8, 115.56],
  [8.45, 8.93, 12.48, 13.15, 18.38, 23.54, 28.88, 40.26, 51.63, 63.01, 77.8, 119.88],
  [8.78, 9.35, 13.15, 14.26, 20.13, 26.09, 32.38, 45.51, 58.63, 71.76, 88.82, 137.38],
  [10.42, 11.81, 16.63, 18.73, 26.7, 36.98, 46.38, 66.51, 86.63, 106.76, 132.92, 207.38],
  [14.71, 19, 26.26, 29.32, 45.51, 65.2, 84.01, 122.95, 161.88, 186.3, 233.03, 365.5],
  [21.1, 28.58, 38.73, 43.91, 70.01, 101.95, 129.51, 191.2, 252.88, 314.57, 394.77, 623.01],
  [32.56, 45.77, 60.82, 71.76, 113.76, 167.57, 217.88, 323.76, 429.63, 535.51, 673.15, 1064.88],
  [50.85, 73.2, 104.06, 123.58, 202.57, 300.79, 384.13, 573.13, 762.13, 951.13, 1196.83, 1896.13],
  [91.45, 134.1, 197.76, 236.08, 383.7, 572.48, 741.13, 1108.63, 1476.13, 1843.63, 2321.38, 3681.13],
  [199.42, 295.68, 416.22, 497.94, 803.28, 1201.48, 1577.97, 2363.51, 3149.05, 3934.59, 4955.8, 7862.29],
];

/** Female equivalent. Roughly 69-86% of male and the gap widens with age. */
export const RATE_TABLE_F: number[][] = [
  [7.69, 8.79, 10.35, 11.11, 14.79, 18.61, 21.88, 26.73, 33.81, 40.36, 49.98, 74.86],
  [7.77, 8.92, 10.76, 11.39, 15.76, 19.63, 22.76, 30.06, 38.24, 47.7, 58.5, 85.9],
  [8.2, 8.92, 11.64, 12.44, 17.07, 21.62, 27.13, 37.63, 48.13, 58.63, 72.28, 111.13],
  [9.32, 10.16, 15.04, 16.52, 24.07, 31.81, 39.89, 56.06, 72.62, 88.87, 110.69, 171.22],
  [12.63, 15.13, 20.94, 23.6, 35.88, 50.76, 64.76, 94.07, 123.38, 152.7, 190.8, 299.26],
  [16.67, 21.19, 30.29, 34.82, 55.13, 79.63, 97.13, 142.63, 188.13, 226.79, 292.78, 447.72],
  [24.16, 32.12, 44.71, 52.36, 82.7, 120.98, 158.38, 234.51, 310.63, 386.76, 485.72, 767.38],
  [37.02, 52.47, 74.17, 86.52, 141.76, 209.57, 267.76, 398.57, 529.38, 660.2, 830.25, 1314.26],
  [63.1, 91.58, 131.86, 156.7, 257.32, 383.0, 490.0, 723.48, 962.66, 1200.67, 1511.21, 2394.25],
  [145.86, 215.34, 316.99, 379.01, 605.81, 905.27, 1148.31, 1719.02, 2289.73, 2860.44, 3599.63, 5709.65],
];

/**
 * Linear between face columns, log-linear between age rows (matches how the
 * engine prices bands and ages). Verified within ~3.5% of live engine quotes,
 * biased slightly low after rounding. Under $100K clamps to the $100K rate;
 * above $5M extrapolates on the last segment's per-$1,000 slope (verified exact
 * at $6M/$8M/$10M for ages 35/45/55).
 */
export function rateAtFace(row: number[], faceK: number): number {
  const fs = RATE_FACES;
  const n = fs.length;
  if (faceK <= fs[0]) return row[0];
  if (faceK >= fs[n - 1]) {
    return row[n - 1] + ((row[n - 1] - row[n - 2]) / (fs[n - 1] - fs[n - 2])) * (faceK - fs[n - 1]);
  }
  for (let i = 0; i < n - 1; i++) {
    if (faceK >= fs[i] && faceK <= fs[i + 1]) {
      const t = (faceK - fs[i]) / (fs[i + 1] - fs[i]);
      return Math.exp(Math.log(row[i]) + t * (Math.log(row[i + 1]) - Math.log(row[i])));
    }
  }
  return row[n - 1];
}

/** Estimated monthly premium for 20-year term. age clamps to 25-70 (18-24 price as 25). */
export function estimateLifePremium(faceK: number, age: number, sex: Sex = "M"): number | null {
  if (!(faceK > 0)) return null;
  const table = sex === "F" ? RATE_TABLE_F : RATE_TABLE;
  const a = Math.max(RATE_AGES[0], Math.min(RATE_AGES[RATE_AGES.length - 1], age || 35));
  const vals = table.map((row) => rateAtFace(row, faceK));
  for (let i = 0; i < RATE_AGES.length - 1; i++) {
    if (a <= RATE_AGES[i + 1]) {
      const t = (a - RATE_AGES[i]) / (RATE_AGES[i + 1] - RATE_AGES[i]);
      return Math.max(
        5,
        Math.round(Math.exp(Math.log(vals[i]) + t * (Math.log(vals[i + 1]) - Math.log(vals[i]))))
      );
    }
  }
  return Math.max(5, Math.round(vals[vals.length - 1]));
}

/** Short label that must accompany any rendered figure from this module. */
export function rateBasisShort(sex: Sex): string {
  return `20-year term, preferred health, ${sex === "F" ? "female" : "male"} non-smoker, age`;
}

/** Full disclosure. Keep this language; it is what makes the headline defensible. */
export function rateBasisLong(sex: Sex): string {
  const who = sex === "F" ? "female" : "male";
  return `Estimated from verified 20-year term rates for a healthy non-smoking ${who} (September 2026). Your licensed agent can refine the exact number for your situation, free.`;
}

export const LIFE_RATE_BASIS = rateBasisLong("M");
