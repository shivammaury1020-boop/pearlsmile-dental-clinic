import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "PearlSmile Dental Clinic | Premium Dental Care",
  description:
    "Experience world-class dental care at PearlSmile Dental Clinic. Expert general, cosmetic, and orthodontic dentistry with compassionate, personalised treatment for a beautiful, healthy smile.",
  keywords: "dental clinic, dentist, cosmetic dentistry, orthodontics, dental implants, teeth whitening, dental care",
  openGraph: {
    title: "PearlSmile Dental Clinic | Premium Dental Care",
    description:
      "Expert dental care delivered with compassion. Book your appointment today.",
    type: "website",
    locale: "en_GB",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full`}
    >
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
