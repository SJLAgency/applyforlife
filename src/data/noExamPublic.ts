// PUBLIC-FACING no-exam / accelerated underwriting program list.
//
// Every row here is backed by a PUBLICATION SOURCE on the carrier's own website.
// The program name, age band, and face ceiling were verified verbatim against the
// URL in `sourceUrl` on 2026-09-11. Do NOT add a row from a producer-only
// compilation (LIBRA IntelliSheets, BGA cheat sheets, or carrier guides marked
// "for agent/producer use only"). Those may only feed the INTERNAL pre-flight tool.
//
// Rule: if a carrier's program name, age band, or face ceiling cannot be sourced
// publicly, the carrier stays OUT of this file.
import type { UwProgram } from "./noExamUw";

export const noExamSourceVerifiedOn = "September 11, 2026";

export const noExamPublicPrograms: (UwProgram & { sourceUrl: string })[] = [
  {
    carrier: "Banner Life / William Penn",
    products: "Term life, any term duration",
    program: "Accelerated Underwriting",
    ageMin: 20,
    ageMax: 60,
    faceMin: 0,
    faceMax: 5000000,
    processing: "Apply on the digital application for the best chance at an accelerated, lab-free decision.",
    notes: "Carrier states men and women age 20 through 60, up to $5M coverage, any term duration.",
    languages: "",
    ny: null,
    excludesTobacco: false,
    sourceUrl: "https://www.bannerlife.com/advisor/our-approach/faq",
  },
  {
    carrier: "Lincoln Financial",
    products: "Term, IUL and VUL",
    program: "Automated underwriting (LincXpress and Lincoln TermAccel)",
    ageMin: 18,
    ageMax: 60,
    faceMin: 0,
    faceMax: 2500000,
    processing: "Straight-through underwriting with no traditional review. Lab work can be waived for qualifying clients in excellent health.",
    notes: "Available for policies of $2.5 million or less, ages 18 to 60.",
    languages: "",
    ny: false,
    excludesTobacco: false,
    sourceUrl:
      "https://www.lincolnfinancial.com/public/professionals/productsandinsights/individuallifeinsurance/partnerwithus/streamlinetheprocess",
  },
  {
    carrier: "MassMutual",
    products: "Individual term and whole life",
    program: "MassExpress Fluidless",
    ageMin: 17,
    ageMax: 50,
    faceMin: 0,
    faceMax: 3000000,
    processing: "Algorithmic underwriting that uses artificial intelligence systems and external consumer data instead of a physical exam or labs.",
    notes: "Physical exam and labs are not required for the fluidless path. Coverage up to $3 million, ages 17 to 50.",
    languages: "",
    ny: null,
    excludesTobacco: false,
    sourceUrl: "https://www.massmutual.com/legal/underwriting-practices",
  },
  {
    carrier: "Penn Mutual",
    products: "Most term and permanent single life products (not survivorship or one-year term)",
    program: "ACE (Accelerated Client Experience)",
    ageMin: 0,
    ageMax: 65,
    faceMin: 0,
    faceMax: 10000000,
    processing: "ACE digital application with instant rate class feedback. Accelerated underwriting in most cases removes medical exams, fluid tests and APS requirements.",
    notes: "Requires an initial assessment of Standard or better. Coverage up to $10 million, less any inforce coverage with Penn Mutual companies.",
    languages: "",
    ny: false,
    excludesTobacco: false,
    sourceUrl:
      "https://www.pennmutual.com/for-financial-professionals/work-with-us/accelerated-client-experience",
  },
  {
    carrier: "Protective Life",
    products: "Eligible life products",
    program: "Velocity accelerated underwriting",
    ageMin: 18,
    ageMax: 60,
    faceMin: 0,
    faceMax: 2000000,
    bands: [
      { ageMin: 18, ageMax: 45, faceMax: 2000000 },
      { ageMin: 46, ageMax: 60, faceMax: 1000000 },
    ],
    processing: "Exam and labs eliminated for qualifying cases, though medical records may still be reviewed.",
    notes: "Maximum face amounts up to $2 million to age 45 and $1 million to age 60.",
    languages: "",
    ny: null,
    excludesTobacco: false,
    sourceUrl:
      "https://allstate.protective.com/about-us/news/life-insurance/product-updates/2024/new-accelerated-underwriting-opportunities",
  },
  {
    carrier: "Prudential",
    products: "Term life and eligible permanent products",
    program: "PruFast Track",
    ageMin: 18,
    ageMax: 60,
    faceMin: 10000,
    faceMax: 3000000,
    processing: "Accelerated underwriting that eliminates the need for a medical exam, using data checks instead.",
    notes: "Eligible between ages 18 and 60, buying between $10,000 and $3 million, quoted Smoker rating or better.",
    languages: "",
    ny: null,
    excludesTobacco: false,
    sourceUrl: "https://www.prudential.com/personal/life-insurance/find-life-insurance-policy/term-life-products",
  },
  {
    carrier: "SBLI",
    products: "Level term 10, 15, 20, 25 and 30 year, and whole life",
    program: "Accelerated Underwriting",
    ageMin: 18,
    ageMax: 60,
    faceMin: 0,
    faceMax: 2000000,
    bands: [
      { ageMin: 18, ageMax: 50, faceMax: 2000000 },
      { ageMin: 51, ageMax: 60, faceMax: 1000000 },
    ],
    processing: "Applicants who meet the criteria can skip medical exams and lab work entirely.",
    notes: "Ages 18 to 50 may apply up to $2 million. Ages 51 to 60 qualify up to $1,000,000.",
    languages: "",
    ny: false,
    excludesTobacco: false,
    sourceUrl: "https://www.sbli.com/life-insurance/accelerated-underwriting",
  },
  {
    carrier: "Securian / Minnesota Life",
    products: "Individual term and permanent single life",
    program: "WriteFit Underwriting",
    ageMin: 18,
    ageMax: 60,
    faceMin: 0,
    faceMax: 3000000,
    bands: [
      { ageMin: 18, ageMax: 50, faceMax: 3000000 },
      { ageMin: 51, ageMax: 60, faceMax: 1000000 },
    ],
    processing: "No medical exam or blood test. Apply by eApp and complete a tele-interview or the client underwriting questionnaire.",
    notes: "Term coverage of $250,000 to $3 million for ages 18 to 50, and $250,000 to $1 million for ages 51 to 60. Available in New York.",
    languages: "",
    ny: true,
    excludesTobacco: false,
    sourceUrl:
      "https://www.securian.com/financial-professionals/how-to-do-business/individual-life-insurance/underwriting-approach/writefit-underwriting-overview.html",
  },
];

export const carriersWithPublicNoExam = Array.from(
  new Set(noExamPublicPrograms.map((p) => p.carrier))
);
