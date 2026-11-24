import type { Metadata } from "next";
import { EB_Garamond, Montserrat } from "next/font/google";
import { Providers } from "@/components/providers/Providers";
import "./globals.css";

const garamond = EB_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-garamond",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Three Brothers Farms | Fresh Farm Products Delivered",
    template: "%s · Three Brothers Farms",
  },
  description: "Thoughtfully sourced Indian kitchen essentials from Three Brothers Farms, made for everyday cooking.",
  applicationName: "Three Brothers Farms",
  openGraph: {
    title: "Three Brothers Farms | Fresh Farm Products Delivered",
    description: "Thoughtfully sourced Indian kitchen essentials, rooted in tradition and made for everyday cooking.",
    siteName: "Three Brothers Farms",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${garamond.variable} ${montserrat.variable} h-full antialiased`}>
      <body className="min-h-full bg-paper text-ink">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
