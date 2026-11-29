import { Inter } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/siteConfig";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Tree Service & Arborist in ${siteConfig.city}, ${siteConfig.state}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    type: "website",
    locale: "en_US",
  },
};

export const viewport = { themeColor: "#143D2B" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-alabaster font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
