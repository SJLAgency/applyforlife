import { noExamPublicPrograms } from "@/data/noExamPublic";
import type { UwProgram } from "@/data/noExamUw";

export type Ownership = "individual" | "trust" | "business";

export type TriageInput = {
  age: number;
  stateCode: string;
  face: number;
  termYears: number;
  tobacco: boolean;
  ownership: Ownership;
  usResident: boolean;
  healthFlag: boolean;
};

export type Lane = "no-exam-likely" | "may-need-uw" | "needs-review";

export type TriageResult = {
  lane: Lane;
  matches: UwProgram[];
  totalMatches: number;
  reasons: string[];
};

// Some carriers cap the face amount differently by age band (for example
// full capacity to age 60, then a much smaller ceiling). When a program
// declares bands, the band matching the applicant's age wins.
export function effectiveFaceMax(p: UwProgram, age: number): number | null {
  if (p.bands && p.bands.length) {
    const band = p.bands.find((b) => age >= b.ageMin && age <= b.ageMax);
    return band ? band.faceMax : null;
  }
  return p.faceMax;
}

// Defaults to the PUBLICLY SOURCED program list. Pass noExamPrograms (the full
// internal list) explicitly for the internal pre-flight tool.
export function triage(
  input: TriageInput,
  programs: UwProgram[] = noExamPublicPrograms
): TriageResult {
  const reasons: string[] = [];

  const matches = programs.filter((p) => {
    if (input.age < p.ageMin || input.age > p.ageMax) return false;
    const cap = effectiveFaceMax(p, input.age);
    if (cap === null) return false;
    if (input.face > cap) return false;
    if (p.faceMin > 0 && input.face < p.faceMin) return false;
    if (input.stateCode === "NY" && p.ny !== true) return false;
    if (input.tobacco && p.excludesTobacco) return false;
    return true;
  });

  // Rank by how much coverage capacity the program still has for this
  // applicant, then by the wider age window.
  matches.sort((a, b) => {
    const ca = effectiveFaceMax(a, input.age) ?? 0;
    const cb = effectiveFaceMax(b, input.age) ?? 0;
    if (cb !== ca) return cb - ca;
    return b.ageMax - a.ageMax;
  });

  let lane: Lane;
  if (!input.usResident) {
    lane = "needs-review";
  } else if (input.healthFlag) {
    lane = "may-need-uw";
  } else if (matches.length > 0) {
    lane = "no-exam-likely";
  } else {
    lane = "needs-review";
  }

  if (input.stateCode === "NY") {
    reasons.push(
      "New York approves products state by state, so far fewer no-exam programs are available there. A licensed agent will confirm what is actually approved for you."
    );
  }
  if (input.tobacco) {
    reasons.push(
      "Tobacco or nicotine use usually moves you out of the best rate classes, and a few carriers exclude it from their no-exam programs entirely."
    );
  }
  if (input.face > 3000000) {
    reasons.push(
      "Face amounts above $3 million often require labs or a medical exam even under an accelerated program."
    );
  }
  if (input.ownership !== "individual") {
    reasons.push(
      "Trust and business owned policies sometimes need extra documentation even when the health path stays exam free."
    );
  }
  if (input.healthFlag) {
    reasons.push(
      "Based on your health answers, the fully automated programs may not apply, but a number of carriers still review your case without an exam."
    );
  }
  if (!input.usResident) {
    reasons.push(
      "Most no-exam programs require U.S. citizenship or permanent residency. Foreign nationals are still insurable, usually through a different underwriting path."
    );
  }

  return { lane, matches, totalMatches: matches.length, reasons };
}
