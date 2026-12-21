import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import FirstVisitOrigin from "@/components/FirstVisitOrigin";
import TextUsButton from "@/components/TextUsButton";
import SalesIQ from "@/components/SalesIQ";
import ExitIntentCapture from "@/components/ExitIntentCapture";
import { REVIEWS } from "@/data/reviews";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.applyforlife.com"),
  alternates: { canonical: "/" },
  title: "ApplyForLife | Life Insurance & Financial Protection",
  description:
    "Life insurance, disability income, long term care, and annuities from SJL Insurance Agency. 30 years experience. Licensed in 40+ states. 30+ top carriers.",
  keywords:
    "life insurance, term life, whole life, disability insurance, long term care, annuities, SJL Insurance Agency",
  openGraph: {
    title: "ApplyForLife | Life Insurance & Financial Protection",
    description:
      "Compare rates from 30+ top carriers. Life, disability, LTC, and annuities from SJL Insurance Agency.",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon-180.png", sizes: "180x180", type: "image/png" },
    ],
    apple: "/icon-180.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* Google Tag Manager */}
        <Script id="gtm-init" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-P3BW4QH4');`}
        </Script>
        {/* End Google Tag Manager */}
        {/* Meta Pixel */}
        <Script id="meta-pixel-init" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '1140020168684881');
fbq('track', 'PageView');`}
        </Script>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-P3BW4QH4"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FirstVisitOrigin />
        <TextUsButton />
        <SalesIQ />
        <ExitIntentCapture />
        <Analytics />
        {/* Sitewide structured data. The Organization node deliberately carries the
            trust and contact signals (phone, email, profiles, service area) without
            any local branding in the visible copy, and names SJL as the parent
            organization so an answer engine has a real, placeable legal entity
            behind the brand. Keep the @id values stable: they are the node
            identifiers SJL's own schema and this site both point at. */}
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                "@id": "https://www.applyforlife.com/#organization",
                name: "ApplyForLife",
                url: "https://www.applyforlife.com",
                logo: "https://www.applyforlife.com/logo.jpg",
                description:
                  "ApplyForLife is a nationwide life insurance marketplace comparing rates from 30+ top carriers. Licensed professionals serving families and businesses across 40+ states.",
                telephone: "+1-214-272-2769",
                email: "applyforlife@sjlagency.com",
                contactPoint: [
                  {
                    "@type": "ContactPoint",
                    contactType: "Sales",
                    telephone: "+1-214-272-2769",
                    email: "applyforlife@sjlagency.com",
                    areaServed: "US",
                    availableLanguage: "English",
                  },
                ],
                areaServed: { "@type": "Country", name: "United States" },
                                /* Real figures from the Google Business Profile, kept in
                                   src/data/reviews.ts. Update with update_review_counts.py so
                                   both sites move together and the number never drifts. */
                                aggregateRating: {
                                  "@type": "AggregateRating",
                                  ratingValue: String(REVIEWS.rating),
                                  reviewCount: String(REVIEWS.count),
                                  bestRating: "5",
                                  worstRating: "1",
                                },
                knowsAbout: [
                  "Term life insurance",
                  "No exam life insurance",
                  "Final expense insurance",
                  "Business life insurance",
                ],
                sameAs: [
                  "https://www.facebook.com/applyforlifeinsurance",
                  "https://x.com/sjlagency",
                  "https://linkedin.com/company/sjl-insurance-agency",
                  "https://g.page/r/CZTVUODWJWv1EAE/review",
                ],
                parentOrganization: {
                  "@type": "InsuranceAgency",
                  "@id": "https://sjlagency.com/#organization",
                  name: "SJL Insurance Agency",
                  url: "https://sjlagency.com/",
                  telephone: "+1-214-272-2769",
                },
              },
              {
                "@type": "WebSite",
                "@id": "https://www.applyforlife.com/#website",
                url: "https://www.applyforlife.com",
                name: "ApplyForLife",
                inLanguage: "en-US",
                publisher: { "@id": "https://www.applyforlife.com/#organization" },
              },
            ],
          }}
        />
      </body>
    </html>
  );
}