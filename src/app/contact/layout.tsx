import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact | Get a Free Quote | ApplyForLife",
  description:
    "Ready to protect your family? Get free life insurance quotes from ApplyForLife. No obligation, real advice. Licensed in 40+ states.",
  openGraph: {
    title: "Contact SJL Insurance Agency | ApplyForLife",
    description:
      "Free quotes. No obligation. Real advice. Contact our licensed team at SJL Insurance Agency for life insurance, disability, LTC, and annuities.",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
