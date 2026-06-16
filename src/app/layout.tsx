import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ApplyForLife | Life Insurance & Financial Protection",
  description:
    "Life insurance, disability income, long term care, and annuities from SJL Insurance Agency. 30 years experience. Licensed in 40+ states. 50+ top carriers.",
  keywords:
    "life insurance, term life, whole life, disability insurance, long term care, annuities, Garland TX, SJL Insurance Agency",
  openGraph: {
    title: "ApplyForLife | Life Insurance & Financial Protection",
    description:
      "Compare rates from 50+ top carriers. Life, disability, LTC, and annuities from SJL Insurance Agency.",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Script src="https://pinney.insureio.com:443/quoting/widgets/1048.js" strategy="beforeInteractive" />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}