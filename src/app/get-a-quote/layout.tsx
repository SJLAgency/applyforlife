import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/get-a-quote" },
  title: "Get a Free Quote | ApplyForLife",
};

export default function GetAQuoteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
