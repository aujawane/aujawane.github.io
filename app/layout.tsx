import type { Metadata, Viewport } from "next";
import { Inter_Tight, JetBrains_Mono } from "next/font/google";

import "./globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter-tight",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aditya Ujawane | Software Engineer",
  description:
    "Aditya Ujawane is a software engineer who builds AI products end to end. Looking for 2027 new grad roles in software, product, AI and forward deployed engineering.",
  openGraph: {
    title: "Aditya Ujawane | Software Engineer",
    description: "I build AI products end to end.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aditya Ujawane | Software Engineer",
    description: "I build AI products end to end.",
  },
};

export const viewport: Viewport = {
  themeColor: "#8A8F93",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${interTight.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
