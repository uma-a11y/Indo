import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";

import { Header } from "../../components/layout/Header";
import { Footer } from "../../components/layout/Footer";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Indo American Stone | Wholesale IQ Quartz & Natural Stone",
    template: "%s | Indo American Stone",
  },
  description:
    "Wholesale engineered quartz (IQ Quartz) and natural stone distributor serving fabricators, builders, architects and designers from our 88,000 sq. ft. warehouse in Kearny, NJ. Trade only.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-stone-50 text-charcoal-900">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
