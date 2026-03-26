import type { Metadata, Viewport } from "next";
import { Press_Start_2P, Inter } from "next/font/google";
import "./globals.css";
import { ThirdwebProvider } from "thirdweb/react";

const pressStart2P = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pixel",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RETRO ROGUES | Mint",
  description:
    "888 pixel art rogues on Ethereum. Free mint for team, 0.000139 ETH for GTD/FCFS/Public. Built different. Stay rogue.",
  keywords: ["RETRO ROGUES", "NFT", "mint", "Ethereum", "pixel art", "RRGZ"],
  authors: [{ name: "RETRO ROGUES" }],
  openGraph: {
    title: "RETRO ROGUES — Mint Now",
    description: "888 pixel art rogues. 4 phases. One legacy.",
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "RETRO ROGUES — Mint Now",
    description: "888 pixel art rogues. 4 phases. One legacy.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${pressStart2P.variable} ${inter.variable}`}>
      <body className="bg-bg-primary text-white antialiased">
        <ThirdwebProvider>
          {children}
        </ThirdwebProvider>
      </body>
    </html>
  );
}
