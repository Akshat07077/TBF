import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import { Providers } from "@/components/providers/Providers";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Three Brothers Farms | Fresh Farm Products Delivered",
    template: "%s · Three Brothers Farms",
  },
  description: "Shop ghee and cooking oils from Three Brothers Farms and get convenient delivery to your doorstep.",
  applicationName: "Three Brothers Farms",
  openGraph: {
    title: "Three Brothers Farms | Fresh Farm Products Delivered",
    description: "Farm-fresh essentials, thoughtfully selected and delivered to your doorstep.",
    siteName: "Three Brothers Farms",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${fraunces.variable} ${outfit.variable} h-full antialiased`}>
      <body className="min-h-full bg-paper text-ink">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
