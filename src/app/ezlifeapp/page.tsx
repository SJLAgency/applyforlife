'use client';

import { useState } from "react";
import Link from "next/link";

type Beneficiary = {
  fullName: string;
  dob: string;
  percent: string;
  relationship: string;
  ssn: string;
};

// Invisible origin tracking. Runs client-side only (guarded against SSR).
// Captures the external referrer, the full landing URL (which carries any
// UTM/gclid params), parsed UTM params, and the GA4 client id when present.
function captureOrigin(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const url = new URL(window.location.href);
  const q = url.searchParams;
  const utmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"];
  const utm: Record<string, string> = {};
  for (const k of utmKeys) {
    const v = q.get(k);
    if (v) utm[k] = v;
  }
  // GA4 client id lives in the _ga cookie (GA1.x.CLIENTID)
  let gaClientId = "";
  const gaMatch = document.cookie.match(/(?:^|;\s*)_ga=GA[0-9]+\.[0-9]+\.([0-9.]+)/);
  if (gaMatch) gaClientId = gaMatch[1];
  const out: Record<string, string> = {
    referrer: document.referrer || "",
    referrerDomain: (() => {
      try { return document.referrer ? new URL(document.referrer).hostname : ""; } catch { return ""; }
    })(),
    landingPage: window.location.pathname || "",
    landingUrl: window.location.href.slice(0, 500) || "",
    utmSource: utm["utm_source"] || "",
    utmMedium: utm["utm_medium"] || "",
    utmCampaign: utm["utm_campaign"] || "",
    utmTerm: utm["utm_term"] || "",
    utmContent: utm["utm_content"] || "",
    gclid: utm["gclid"] || "",
    fbclid: utm["fbclid"] || "",
    gaClientId: gaClientId,
  };
  // Merge first-visit origin captured earlier in the session (e.g. the lead landed
  // on a state/blog page from Google, then navigated to this form). The first page
  // of the session carries the real external referrer/UTM; later internal pages
  // would only show our own domain as referrer. First-visit wins where it exists.
  try {
    const firstRaw = localStorage.getItem("afl_first_origin");
    if (firstRaw) {
      const f = JSON.parse(firstRaw);
      if (f && f.referrer && !out.referrer) out.referrer = f.referrer;
      if (f && f.referrerDomain && !out.referrerDomain) out.referrerDomain = f.referrerDomain;
      if (f && f.landingPage) out.landingPage = out.landingPage || f.landingPage;
      if (!out.utmSource && f.utmSource) { out.utmSource = f.utmSource; out.utmMedium = out.utmMedium || f.utmMedium || ""; out.utmCampaign = out.utmCampaign || f.utmCampaign || ""; }
    }
  } catch { /* best-effort */ }
  return out;
}

export default function EasyAppPage() {
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  // Section 2, Proposed Insured
  const [insured, setInsured] = useState({
    firstName: "", middleName: "", lastName: "",
    dob: "", sex: "", height: "", weight: "",
    address: "", city: "", state: "", zip: "",
    homePhone: "", workPhone: "", cell: "",
    bestTime: "", email: "",
    dlNumber: "", ssn: "", usCitizen: "Yes",
    birthPlace: "", occupation: "",
    annualIncome: "", netWorth: "",
  });

  // Section 3, Rate & Plan
  const [rate, setRate] = useState({
    carrier: "", plan: "", faceAmount: "", rateClass: "",
    modalPremium: "", mode: "Annual",
    paymentPlan: "EFT", riders: "", bind: "No",
    existingInsurance: "", replacement: "", purpose: "",
  });

  // Section 4, Owner Info
  const [owner, setOwner] = useState({
    isInsuredOwner: "Yes",
    ownerName: "", trusteeName: "",
    address: "", city: "", state: "", zip: "",
    taxId: "", trustDate: "", trustState: "", trustType: "Revocable",
  });

  // Section 5, Beneficiaries
  const [beneficiaries, setBeneficiaries] = useState({
    primary1: { fullName: "", dob: "", percent: "", relationship: "", ssn: "" } as Beneficiary,
    primary2: { fullName: "", dob: "", percent: "", relationship: "", ssn: "" } as Beneficiary,
    contingent1: { fullName: "", dob: "", percent: "", relationship: "", ssn: "" } as Beneficiary,
    contingent2: { fullName: "", dob: "", percent: "", relationship: "", ssn: "" } as Beneficiary,
  });

  const updateInsured = (field: string, value: string) =>
    setInsured((prev) => ({ ...prev, [field]: value }));

  const updateRate = (field: string, value: string) =>
    setRate((prev) => ({ ...prev, [field]: value }));

  const updateOwner = (field: string, value: string) =>
    setOwner((prev) => ({ ...prev, [field]: value }));

  const updateBeneficiary = (key: string, field: string, value: string) =>
    setBeneficiaries((prev) => ({
      ...prev,
      [key]: { ...prev[key as keyof typeof prev], [field]: value },
    }));

  const handleSubmit = async () => {
    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/submit-ezlife", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ insured, rate, owner, beneficiaries, tracking: captureOrigin() }),
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
      } else {
        setError(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = "w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition";
  const labelClass = "block text-sm font-medium text-navy mb-1";
  const sectionClass = "bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6";

  const stepLabels = ["Your Info", "Rate & Plan", "Owner", "Beneficiaries"];

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="text-center max-w-lg mx-auto p-10">
          <div className="text-5xl mb-4">✅</div>
          <h1 className="heading-serif text-3xl text-navy mb-4">Application Submitted!</h1>
          <p className="text-gray-600 mb-6">
            Thank you! Your application has been received. Our licensed team will review it
            and be in touch with you shortly to discuss your options.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn btn-primary">Back to Home</Link>
            <a href="https://calendly.com/sjlagency/insurance-review" target="_blank" className="btn btn-gold">
              Schedule a Call
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-cream min-h-screen">
      {/* Hero Banner */}
      <section className="bg-navy text-white py-14">
        <div className="container-main text-center">
          <h1 className="heading-serif text-3xl md:text-4xl mb-3">EZLife Application</h1>
          <p className="text-white/80 max-w-xl mx-auto">
            Complete the application and our team will take it from here. No obligation, just a quick start.
          </p>
          <p className="text-gold/70 text-sm mt-2 italic">As seen on TERM4SALE.com</p>
        </div>
      </section>

      <div className="container-main py-8 max-w-3xl">
        {/* Step Indicator */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                step >= s ? "bg-gold text-white" : "bg-gray-200 text-gray-500"
              }`}>
                {s}
              </div>
              <span className={`text-xs hidden sm:inline ${step >= s ? "text-navy font-medium" : "text-gray-400"}`}>
                {stepLabels[s - 1]}
              </span>
              {s < 4 && <div className="w-8 h-0.5 bg-gray-200" />}
            </div>
          ))}
        </div>

        {/* Section 2: Proposed Insured */}
        {step === 1 && (
          <div>
            <div className={sectionClass}>
              <h2 className="heading-serif text-xl text-navy mb-1">Your Information</h2>
              <p className="text-sm text-gray-500 mb-5">Section 2, Proposed Insured</p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <label className={labelClass}>First Name</label>
                  <input className={inputClass} value={insured.firstName} onChange={(e) => updateInsured("firstName", e.target.value)} placeholder="John" />
                </div>
                <div>
                  <label className={labelClass}>Middle Name</label>
                  <input className={inputClass} value={insured.middleName} onChange={(e) => updateInsured("middleName", e.target.value)} />
                </div>
                <div>
                  <label className={labelClass}>Last Name</label>
                  <input className={inputClass} value={insured.lastName} onChange={(e) => updateInsured("lastName", e.target.value)} placeholder="Smith" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <label className={labelClass}>Date of Birth</label>
                  <input type="date" className={inputClass} value={insured.dob} onChange={(e) => updateInsured("dob", e.target.value)} />
                </div>
                <div>
                  <label className={labelClass}>Sex</label>
                  <select className={inputClass} value={insured.sex} onChange={(e) => updateInsured("sex", e.target.value)}>
                    <option value="">Select...</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className={labelClass}>Height</label>
                    <input className={inputClass} value={insured.height} onChange={(e) => updateInsured("height", e.target.value)} placeholder="5'10&quot;" />
                  </div>
                  <div>
                    <label className={labelClass}>Weight</label>
                    <input className={inputClass} value={insured.weight} onChange={(e) => updateInsured("weight", e.target.value)} placeholder="175" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="md:col-span-2">
                  <label className={labelClass}>Street Address</label>
                  <input className={inputClass} value={insured.address} onChange={(e) => updateInsured("address", e.target.value)} placeholder="123 Main St" />
                </div>
                <div>
                  <label className={labelClass}>City</label>
                  <input className={inputClass} value={insured.city} onChange={(e) => updateInsured("city", e.target.value)} />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className={labelClass}>State</label>
                    <input className={inputClass} value={insured.state} onChange={(e) => updateInsured("state", e.target.value)} placeholder="TX" maxLength={2} />
                  </div>
                  <div>
                    <label className={labelClass}>ZIP</label>
                    <input className={inputClass} value={insured.zip} onChange={(e) => updateInsured("zip", e.target.value)} placeholder="75001" maxLength={5} />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <label className={labelClass}>Home Phone</label>
                  <input className={inputClass} value={insured.homePhone} onChange={(e) => updateInsured("homePhone", e.target.value)} placeholder="(555) 123-4567" />
                </div>
                <div>
                  <label className={labelClass}>Work Phone</label>
                  <input className={inputClass} value={insured.workPhone} onChange={(e) => updateInsured("workPhone", e.target.value)} />
                </div>
                <div>
                  <label className={labelClass}>Cell Phone</label>
                  <input className={inputClass} value={insured.cell} onChange={(e) => updateInsured("cell", e.target.value)} />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className={labelClass}>Email</label>
                  <input type="email" className={inputClass} value={insured.email} onChange={(e) => updateInsured("email", e.target.value)} placeholder="john@example.com" required />
                </div>
                <div>
                  <label className={labelClass}>Best Time to Contact</label>
                  <select className={inputClass} value={insured.bestTime} onChange={(e) => updateInsured("bestTime", e.target.value)}>
                    <option value="">Select...</option>
                    <option value="Morning">Morning</option>
                    <option value="Afternoon">Afternoon</option>
                    <option value="Evening">Evening</option>
                    <option value="ASAP">ASAP</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className={labelClass}>Driver's License #</label>
                  <input className={inputClass} value={insured.dlNumber} onChange={(e) => updateInsured("dlNumber", e.target.value)} />
                </div>
                <div>
                  <label className={labelClass}>SSN #</label>
                  <input className={inputClass} value={insured.ssn} onChange={(e) => updateInsured("ssn", e.target.value)} placeholder="XXX-XX-XXXX" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className={labelClass}>US Citizen</label>
                  <select className={inputClass} value={insured.usCitizen} onChange={(e) => updateInsured("usCitizen", e.target.value)}>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Birth Place</label>
                  <input className={inputClass} value={insured.birthPlace} onChange={(e) => updateInsured("birthPlace", e.target.value)} placeholder="City, State" required />
                </div>
              </div>

              <div className="mb-4">
                <label className={labelClass}>Occupation</label>
                <input className={inputClass} value={insured.occupation} onChange={(e) => updateInsured("occupation", e.target.value)} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className={labelClass}>Annual Income ($)</label>
                  <input type="number" className={inputClass} value={insured.annualIncome} onChange={(e) => updateInsured("annualIncome", e.target.value)} />
                </div>
                <div>
                  <label className={labelClass}>Net Worth ($)</label>
                  <input type="number" className={inputClass} value={insured.netWorth} onChange={(e) => updateInsured("netWorth", e.target.value)} />
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button onClick={() => setStep(2)} className="btn btn-gold">
                Next, Rate & Plan →
              </button>
            </div>
          </div>
        )}

        {/* Section 3: Rate & Plan */}
        {step === 2 && (
          <div>
            <div className={sectionClass}>
              <h2 className="heading-serif text-xl text-navy mb-1">Rate & Plan Information</h2>
              <p className="text-sm text-gray-500 mb-5">Section 3, Optional</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className={labelClass}>Carrier</label>
                  <input className={inputClass} value={rate.carrier} onChange={(e) => updateRate("carrier", e.target.value)} placeholder="e.g. Banner Life" />
                </div>
                <div>
                  <label className={labelClass}>Plan</label>
                  <input className={inputClass} value={rate.plan} onChange={(e) => updateRate("plan", e.target.value)} placeholder="e.g. OPTerm 30" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className={labelClass}>Face Amount ($)</label>
                  <input type="number" className={inputClass} value={rate.faceAmount} onChange={(e) => updateRate("faceAmount", e.target.value)} placeholder="e.g. 500000" />
                </div>
                <div>
                  <label className={labelClass}>Rate Class</label>
                  <input className={inputClass} value={rate.rateClass} onChange={(e) => updateRate("rateClass", e.target.value)} placeholder="e.g. Preferred Plus" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className={labelClass}>Modal Premium ($)</label>
                  <input type="number" step="0.01" className={inputClass} value={rate.modalPremium} onChange={(e) => updateRate("modalPremium", e.target.value)} placeholder="e.g. 186.52" />
                </div>
                <div>
                  <label className={labelClass}>Mode</label>
                  <select className={inputClass} value={rate.mode} onChange={(e) => updateRate("mode", e.target.value)}>
                    <option value="Annual">Annual</option>
                    <option value="Semi-Annual">Semi-Annual</option>
                    <option value="Quarterly">Quarterly</option>
                    <option value="Monthly">Monthly</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className={labelClass}>Payment Plan</label>
                  <select className={inputClass} value={rate.paymentPlan} onChange={(e) => updateRate("paymentPlan", e.target.value)}>
                    <option value="Credit">Credit Card</option>
                    <option value="EFT">EFT (Bank Draft)</option>
                    <option value="Check">Check</option>
                  </select>
                </div>
              </div>

              <div className="mb-4">
                <label className={labelClass}>Existing Insurance</label>
                <input className={inputClass} value={rate.existingInsurance} onChange={(e) => updateRate("existingInsurance", e.target.value)} placeholder="Describe any existing policies" />
              </div>

              <div className="mb-4">
                <label className={labelClass}>Do you plan to cancel another policy & replace it with this one?</label>
                <select className={inputClass} value={rate.replacement} onChange={(e) => updateRate("replacement", e.target.value)}>
                  <option value="">Select...</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Purpose for Insurance</label>
                <input className={inputClass} value={rate.purpose} onChange={(e) => updateRate("purpose", e.target.value)} placeholder="e.g. Income protection, mortgage, family security" />
              </div>
            </div>

            <div className="flex justify-between">
              <button onClick={() => setStep(1)} className="btn border-2 border-navy text-navy">
                ← Back
              </button>
              <button onClick={() => setStep(3)} className="btn btn-gold">
                Next, Owner Info →
              </button>
            </div>
          </div>
        )}

        {/* Section 4: Owner Info */}
        {step === 3 && (
          <div>
            <div className={sectionClass}>
              <h2 className="heading-serif text-xl text-navy mb-1">Owner Information</h2>
              <p className="text-sm text-gray-500 mb-5">Section 4</p>

              <div className="mb-6">
                <label className={labelClass}>Is the insured the owner of the insurance policy?</label>
                <select className={inputClass} value={owner.isInsuredOwner} onChange={(e) => updateOwner("isInsuredOwner", e.target.value)}>
                  <option value="Yes">Yes, Skip this section</option>
                  <option value="No">No, I need to enter owner/trust info</option>
                </select>
              </div>

              {owner.isInsuredOwner === "No" && (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className={labelClass}>Owner/Trust Name</label>
                      <input className={inputClass} value={owner.ownerName} onChange={(e) => updateOwner("ownerName", e.target.value)} />
                    </div>
                    <div>
                      <label className={labelClass}>Trustee Name</label>
                      <input className={inputClass} value={owner.trusteeName} onChange={(e) => updateOwner("trusteeName", e.target.value)} />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className={labelClass}>Street Address</label>
                    <input className={inputClass} value={owner.address} onChange={(e) => updateOwner("address", e.target.value)} />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <label className={labelClass}>City</label>
                      <input className={inputClass} value={owner.city} onChange={(e) => updateOwner("city", e.target.value)} />
                    </div>
                    <div>
                      <label className={labelClass}>State</label>
                      <input className={inputClass} value={owner.state} onChange={(e) => updateOwner("state", e.target.value)} maxLength={2} />
                    </div>
                    <div>
                      <label className={labelClass}>ZIP</label>
                      <input className={inputClass} value={owner.zip} onChange={(e) => updateOwner("zip", e.target.value)} maxLength={5} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className={labelClass}>Tax ID #</label>
                      <input className={inputClass} value={owner.taxId} onChange={(e) => updateOwner("taxId", e.target.value)} />
                    </div>
                    <div>
                      <label className={labelClass}>Trust Date</label>
                      <input type="date" className={inputClass} value={owner.trustDate} onChange={(e) => updateOwner("trustDate", e.target.value)} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>Trust State</label>
                      <input className={inputClass} value={owner.trustState} onChange={(e) => updateOwner("trustState", e.target.value)} maxLength={2} />
                    </div>
                    <div>
                      <label className={labelClass}>Trust Type</label>
                      <select className={inputClass} value={owner.trustType} onChange={(e) => updateOwner("trustType", e.target.value)}>
                        <option value="Revocable">Revocable</option>
                        <option value="Irrevocable">Irrevocable</option>
                      </select>
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="flex justify-between">
              <button onClick={() => setStep(2)} className="btn border-2 border-navy text-navy">
                ← Back
              </button>
              <button onClick={() => setStep(4)} className="btn btn-gold">
                Next, Beneficiaries →
              </button>
            </div>
          </div>
        )}

        {/* Section 5: Beneficiaries */}
        {step === 4 && (
          <div>
            <div className={sectionClass}>
              <h2 className="heading-serif text-xl text-navy mb-1">Beneficiaries</h2>
              <p className="text-sm text-gray-500 mb-5">Section 5, All fields optional</p>

              {/* Primary #1 */}
              <div className="bg-cream/50 rounded-lg p-4 mb-4 border border-gray-100">
                <h3 className="font-semibold text-navy mb-3">Primary Beneficiary #1</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="md:col-span-2">
                    <label className={labelClass}>Full Name</label>
                    <input className={inputClass} value={beneficiaries.primary1.fullName} onChange={(e) => updateBeneficiary("primary1", "fullName", e.target.value)} />
                  </div>
                  <div>
                    <label className={labelClass}>DOB</label>
                    <input type="date" className={inputClass} value={beneficiaries.primary1.dob} onChange={(e) => updateBeneficiary("primary1", "dob", e.target.value)} />
                  </div>
                  <div>
                    <label className={labelClass}>Percentage (%)</label>
                    <input className={inputClass} value={beneficiaries.primary1.percent} onChange={(e) => updateBeneficiary("primary1", "percent", e.target.value)} placeholder="100" />
                  </div>
                  <div>
                    <label className={labelClass}>Relationship</label>
                    <input className={inputClass} value={beneficiaries.primary1.relationship} onChange={(e) => updateBeneficiary("primary1", "relationship", e.target.value)} placeholder="Spouse" />
                  </div>
                  <div>
                    <label className={labelClass}>SSN #</label>
                    <input className={inputClass} value={beneficiaries.primary1.ssn} onChange={(e) => updateBeneficiary("primary1", "ssn", e.target.value)} />
                  </div>
                </div>
              </div>

              {/* Primary #2 */}
              <div className="bg-cream/50 rounded-lg p-4 mb-4 border border-gray-100">
                <h3 className="font-semibold text-navy mb-3">Primary Beneficiary #2 <span className="text-gray-400 font-normal text-sm">(optional)</span></h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="md:col-span-2">
                    <label className={labelClass}>Full Name</label>
                    <input className={inputClass} value={beneficiaries.primary2.fullName} onChange={(e) => updateBeneficiary("primary2", "fullName", e.target.value)} />
                  </div>
                  <div>
                    <label className={labelClass}>DOB</label>
                    <input type="date" className={inputClass} value={beneficiaries.primary2.dob} onChange={(e) => updateBeneficiary("primary2", "dob", e.target.value)} />
                  </div>
                  <div>
                    <label className={labelClass}>Percentage (%)</label>
                    <input className={inputClass} value={beneficiaries.primary2.percent} onChange={(e) => updateBeneficiary("primary2", "percent", e.target.value)} placeholder="50" />
                  </div>
                  <div>
                    <label className={labelClass}>Relationship</label>
                    <input className={inputClass} value={beneficiaries.primary2.relationship} onChange={(e) => updateBeneficiary("primary2", "relationship", e.target.value)} />
                  </div>
                  <div>
                    <label className={labelClass}>SSN #</label>
                    <input className={inputClass} value={beneficiaries.primary2.ssn} onChange={(e) => updateBeneficiary("primary2", "ssn", e.target.value)} />
                  </div>
                </div>
              </div>

              {/* Contingent #1 */}
              <div className="bg-cream/50 rounded-lg p-4 mb-4 border border-gray-100">
                <h3 className="font-semibold text-navy mb-3">Contingent Beneficiary #1 <span className="text-gray-400 font-normal text-sm">(optional)</span></h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="md:col-span-2">
                    <label className={labelClass}>Full Name</label>
                    <input className={inputClass} value={beneficiaries.contingent1.fullName} onChange={(e) => updateBeneficiary("contingent1", "fullName", e.target.value)} />
                  </div>
                  <div>
                    <label className={labelClass}>DOB</label>
                    <input type="date" className={inputClass} value={beneficiaries.contingent1.dob} onChange={(e) => updateBeneficiary("contingent1", "dob", e.target.value)} />
                  </div>
                  <div>
                    <label className={labelClass}>Percentage (%)</label>
                    <input className={inputClass} value={beneficiaries.contingent1.percent} onChange={(e) => updateBeneficiary("contingent1", "percent", e.target.value)} placeholder="100" />
                  </div>
                  <div>
                    <label className={labelClass}>Relationship</label>
                    <input className={inputClass} value={beneficiaries.contingent1.relationship} onChange={(e) => updateBeneficiary("contingent1", "relationship", e.target.value)} />
                  </div>
                  <div>
                    <label className={labelClass}>SSN #</label>
                    <input className={inputClass} value={beneficiaries.contingent1.ssn} onChange={(e) => updateBeneficiary("contingent1", "ssn", e.target.value)} />
                  </div>
                </div>
              </div>

              {/* Contingent #2 */}
              <div className="bg-cream/50 rounded-lg p-4 border border-gray-100">
                <h3 className="font-semibold text-navy mb-3">Contingent Beneficiary #2 <span className="text-gray-400 font-normal text-sm">(optional)</span></h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="md:col-span-2">
                    <label className={labelClass}>Full Name</label>
                    <input className={inputClass} value={beneficiaries.contingent2.fullName} onChange={(e) => updateBeneficiary("contingent2", "fullName", e.target.value)} />
                  </div>
                  <div>
                    <label className={labelClass}>DOB</label>
                    <input type="date" className={inputClass} value={beneficiaries.contingent2.dob} onChange={(e) => updateBeneficiary("contingent2", "dob", e.target.value)} />
                  </div>
                  <div>
                    <label className={labelClass}>Percentage (%)</label>
                    <input className={inputClass} value={beneficiaries.contingent2.percent} onChange={(e) => updateBeneficiary("contingent2", "percent", e.target.value)} placeholder="50" />
                  </div>
                  <div>
                    <label className={labelClass}>Relationship</label>
                    <input className={inputClass} value={beneficiaries.contingent2.relationship} onChange={(e) => updateBeneficiary("contingent2", "relationship", e.target.value)} />
                  </div>
                  <div>
                    <label className={labelClass}>SSN #</label>
                    <input className={inputClass} value={beneficiaries.contingent2.ssn} onChange={(e) => updateBeneficiary("contingent2", "ssn", e.target.value)} />
                  </div>
                </div>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">
                {error}
              </div>
            )}

            <div className="flex justify-between">
              <button onClick={() => setStep(3)} className="btn border-2 border-navy text-navy">
                ← Back
              </button>
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className={`btn ${submitting ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "btn-gold"}`}
              >
                {submitting ? "Submitting..." : "Submit Application"}
              </button>
            </div>
          </div>
        )}

        {/* Footer branding */}
        <div className="text-center mt-10 mb-6">
          <div className="gold-divider mx-auto mb-3" />
          <p className="text-xs text-gray-400">
            <strong className="text-navy">ApplyForLife</strong> &bull; Powered by <strong className="text-navy">SJL Insurance Agency</strong> &bull; 214-272-2769 &bull; applyforlife@sjlagency.com
          </p>
          <p className="text-xs text-gray-400 mt-1 italic">As seen on TERM4SALE.com</p>
        </div>
      </div>
    </div>
  );
}