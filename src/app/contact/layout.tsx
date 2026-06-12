import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Get a Free Quote | ApplyForLife",
  description:
    "Ready to protect your family? Get free life insurance quotes from SJL Insurance Agency. No obligation, real advice. Licensed in 40+ states. Based in Garland, TX.",
  openGraph: {
    title: "Contact SJL Insurance Agency | ApplyForLife",
    description:
      "Free quotes. No obligation. Real advice. Contact Seth at SJL Insurance Agency for life insurance, disability, LTC, and annuities.",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
