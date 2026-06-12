"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

export default function ContactPage() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/submit-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
      });

      if (!res.ok) throw new Error("Something went wrong. Please try again.");
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <section className="bg-cream py-20 md:py-28">
        <div className="container-main text-center max-w-xl animate-fade-in-up">
          <div className="text-sage text-5xl mb-4">✓</div>
          <h1 className="heading-serif text-3xl md:text-4xl text-navy mb-4">
            Thanks, We&apos;ll Be in Touch!
          </h1>
          <p className="text-charcoal/70 text-lg mb-8">
            Seth will review your information and reach out shortly. In the meantime, feel free to call or email.
          </p>
          <Link href="/" className="btn btn-outline">
            Back to Home
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-white py-20 md:py-28">
        <div className="container-main text-center animate-fade-in-up">
          <h1 className="heading-serif text-3xl md:text-5xl lg:text-6xl leading-tight mb-6">
            Ready to Get Started? Let&apos;s Talk.
          </h1>
          <p className="text-lg md:text-xl text-white/80">
            Free quotes. No obligation. Real advice.
          </p>
        </div>
      </section>

      {/* Form + Info */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-main">
          <div className="grid lg:grid-cols-3 gap-12 max-w-5xl mx-auto">
            {/* Form */}
            <form onSubmit={handleSubmit} className="lg:col-span-2 bg-white rounded-xl p-8 shadow-sm border border-navy/5">
              <div className="grid md:grid-cols-2 gap-6">
                {/* First Name */}
                <div>
                  <label className="block text-sm font-medium text-navy mb-1">First Name *</label>
                  <input
                    required
                    name="firstName"
                    className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-colors bg-white"
                  />
                </div>
                {/* Last Name */}
                <div>
                  <label className="block text-sm font-medium text-navy mb-1">Last Name *</label>
                  <input
                    required
                    name="lastName"
                    className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-colors bg-white"
                  />
                </div>
                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-navy mb-1">Email *</label>
                  <input
                    required
                    type="email"
                    name="email"
                    className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-colors bg-white"
                  />
                </div>
                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-navy mb-1">Phone *</label>
                  <input
                    required
                    type="tel"
                    name="phone"
                    className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-colors bg-white"
                  />
                </div>
                {/* Age / DOB */}
                <div>
                  <label className="block text-sm font-medium text-navy mb-1">Age / Date of Birth *</label>
                  <input
                    required
                    name="age"
                    placeholder="e.g. 35 or 01/15/1990"
                    className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-colors bg-white"
                  />
                </div>
                {/* State */}
                <div>
                  <label className="block text-sm font-medium text-navy mb-1">State *</label>
                  <select
                    required
                    name="state"
                    className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-colors bg-white"
                  >
                    <option value="">Select state</option>
                    {["AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA","KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY"].map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                {/* Looking for */}
                <div>
                  <label className="block text-sm font-medium text-navy mb-1">What are you looking for? *</label>
                  <select required name="lookingFor" className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-colors bg-white">
                    <option value="">Select one</option>
                    {["Term Life", "Whole Life", "Disability", "LTC", "Annuity", "Not Sure"].map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </div>
                {/* Coverage */}
                <div>
                  <label className="block text-sm font-medium text-navy mb-1">Coverage Amount</label>
                  <select name="coverageAmount" className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-colors bg-white">
                    <option value="">Select one</option>
                    {["$100K", "$250K", "$500K", "$1M", "$2M+", "Not Sure"].map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </div>
                {/* Best time */}
                <div>
                  <label className="block text-sm font-medium text-navy mb-1">Best time to call</label>
                  <select name="bestTime" className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-colors bg-white">
                    <option value="">Select one</option>
                    {["Morning", "Afternoon", "Evening"].map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Message */}
              <div className="mt-6">
                <label className="block text-sm font-medium text-navy mb-1">Message / Questions</label>
                <textarea
                  name="message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-navy/10 focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition-colors bg-white resize-y"
                />
              </div>

              {error && (
                <p className="text-red-500 text-sm mt-4">{error}</p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn btn-primary text-base mt-6 w-full sm:w-auto disabled:opacity-50"
              >
                {submitting ? "Sending..." : "Get My Free Quote"}
              </button>
            </form>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="heading-serif text-xl text-navy mb-4">SJL Insurance Agency</h3>
                <div className="space-y-3 text-charcoal/70">
                  <p>Garland, TX</p>
                  <p>Phone: 214-272-2769</p>
                  <p>Email: hello@applyforlife.com</p>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-navy mb-3">Business Hours</h4>
                <div className="space-y-1 text-charcoal/70 text-sm">
                  <p>Mon &ndash; Fri: 8:00 AM &ndash; 6:00 PM CST</p>
                  <p>Sat: By Appointment</p>
                  <p>Sun: Closed</p>
                </div>
              </div>

              <div className="bg-navy text-white rounded-xl p-6">
                <p className="heading-serif text-lg mb-2">Not sure what you need?</p>
                <p className="text-white/70 text-sm leading-relaxed">
                  No problem. Seth will listen to your situation and recommend the right coverage &mdash; no pressure, just honest advice.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}