import { REVIEWS } from "@/data/reviews";

/**
 * On-page review / trust badge for the faceless ApplyForLife brand.
 *
 * Renders the SJL Google Business Profile rating + count as a small,
 * subtle trust signal. AFL is a faceless national marketplace, so this
 * shows ONLY the number and rating (no reviewer names, no Seth, no city).
 * The badge pulls directly from src/data/reviews.ts so it can never drift
 * out of sync with the schema in layout.tsx.
 *
 * Usage: <ReviewBadge className="..." />  (optional className for sizing/color)
 */
export default function ReviewBadge({
  className = "",
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  const stars = Math.round(Number(REVIEWS.rating));
  const starClass = light ? "text-gold" : "text-gold";
  return (
    <div
      className={
        "inline-flex items-center gap-3 " +
        (light ? "text-white/70" : "text-charcoal/70") +
        " text-sm " +
        className
      }
      aria-label={`${REVIEWS.rating} out of 5 stars from ${REVIEWS.count} Google reviews`}
    >
      <span className="flex items-center gap-0.5" aria-hidden="true">
        {[...Array(5)].map((_, i) => (
          <span
            key={i}
            className={
              "text-base " + (i < stars ? starClass : "opacity-30 " + starClass)
            }
          >
            ★
          </span>
        ))}
      </span>
      <span>
        <span className="font-semibold">{REVIEWS.rating.toFixed(1)}</span>
        {" · "}
        {REVIEWS.count} Google reviews
      </span>
    </div>
  );
}
