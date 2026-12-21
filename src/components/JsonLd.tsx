// Reusable JSON-LD structured data component for SEO rich results.
// Usage: <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", ... }} />
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
