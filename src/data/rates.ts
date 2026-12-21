// Life insurance rate data, ALL FIGURES VERIFIED from SJL's CompuLife quote engine
// (cqsl.cgi, UserLocation 2825), pulled 2026-08-05. Never replace with third-party data.
// Spec: $500,000 face, 20-yr level term, Preferred Plus (PP = Preferred Best),
// non-smoker, Texas rates. Monthly = best-ranked carrier's monthly premium.

export interface RateByAge {
  age: number;
  male: number;   // verified monthly, $500K 20-yr term, Preferred Plus
  female: number;
}

export const term500kByAge: RateByAge[] = [
  { age: 25, male: 17.95, female: 14.79 },
  { age: 30, male: 18.38, female: 15.76 },
  { age: 35, male: 20.13, female: 17.07 },
  { age: 40, male: 26.7, female: 24.07 },
  { age: 45, male: 45.51, female: 35.88 },
  { age: 50, male: 70.01, female: 55.13 },
  { age: 55, male: 113.76, female: 82.7 },
  { age: 60, male: 202.57, female: 141.76 },
  { age: 65, male: 383.7, female: 260.34 },
];

// Monthly premium by health class, verified. Best carrier per class/age.
export interface RiskClassRow {
  age: number;
  sex: "M" | "F";
  preferredPlus: number; // PP
  preferred: number;     // P
  regular: number;       // R
}

export const termByRiskClass: RiskClassRow[] = [
  { age: 30, sex: "M", preferredPlus: 18.38, preferred: 23.2, regular: 34.13 },
  { age: 40, sex: "M", preferredPlus: 26.7, preferred: 34.57, regular: 53.82 },
  { age: 50, sex: "M", preferredPlus: 70.01, preferred: 83.13, regular: 126.45 },
  { age: 60, sex: "M", preferredPlus: 202.57, preferred: 228.38, regular: 358.32 },
  { age: 30, sex: "F", preferredPlus: 15.76, preferred: 17.95, regular: 28.45 },
  { age: 40, sex: "F", preferredPlus: 24.07, preferred: 28.88, regular: 42.45 },
  { age: 50, sex: "F", preferredPlus: 55.13, preferred: 64.76, regular: 98.01 },
  { age: 60, sex: "F", preferredPlus: 141.76, preferred: 162.76, regular: 248.99 },
];

// Monthly premium by term length, verified, age 40, $500K, Preferred Plus.
export const termByLength = [
  { term: "10 years", male: 16.99, female: 14.85 },
  { term: "20 years", male: 26.7, female: 24.07 },
  { term: "30 years", male: 49.45, female: 38.95 },
];

export const rateFactors = [
  {
    icon: "🎂",
    title: "Age",
    text: "The single biggest factor. Term rates stay low through your 30s, then climb, roughly doubling every 8-10 years after 40.",
  },
  {
    icon: "❤️",
    title: "Health",
    text: "Your health rating (Preferred Plus, Preferred, or Regular) can change your premium by 1.5-2x. Manageable conditions may still qualify for preferred rates.",
  },
  {
    icon: "🚭",
    title: "Smoking status",
    text: "Non-smokers pay dramatically less, up to 4x less at older ages. Quitting for 12+ months can earn you non-smoker rates.",
  },
  {
    icon: "⚖️",
    title: "Gender",
    text: "Women live longer on average, so they typically pay 10-25% less than men of the same age and health.",
  },
  {
    icon: "📏",
    title: "Coverage amount",
    text: "More coverage costs more, but term premiums scale roughly in proportion. $500K costs about twice $250K at the same age.",
  },
  {
    icon: "⏳",
    title: "Term length",
    text: "A 30-year term costs more than a 20-year term because you're locking in rates for longer. Choose the length that matches your need (mortgage, kids, career).",
  },
];
