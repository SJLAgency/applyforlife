import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/ezlifeapp" },
  title: "EZLife Application | ApplyForLife",
};

export default function EZLifeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
