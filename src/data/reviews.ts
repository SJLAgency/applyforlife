/**
 * Public review figures used in the sitewide Organization structured data.
 *
 * Source of truth: the SJL Insurance Agency Google Business Profile. All three
 * sites advertise the same entity, so one figure covers them. Update with
 * `python3 ~/.hermes/scripts/update_review_counts.py --rating X --count N`,
 * which rewrites this file, the sibling file on the other Next.js site, and the
 * matching schema on sjlagency.com, then deploy all three.
 *
 * Why it is a data file: an aggregateRating that drifts from the real profile is
 * worse than none, since answer engines cross check the claim against the profile.
 * Keep it accurate or remove it.
 */
export const REVIEWS = {
  rating: 5.0,
  count: 33,
  source: "Google",
  /** When these numbers were last confirmed against the GBP. */
  verifiedOn: "2026-11-18",
} as const;
