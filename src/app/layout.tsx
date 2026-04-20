import type { Metadata } from "next";
import { Inter, Cinzel } from "next/font/google";
import "./globals.css";
import LayoutWrapper from "../components/layout/LayoutWrapper";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "Telling the Stories of Gold Souls | Colorado Photography",
  description: "Wedding, lifestyle, and storytelling photography in Colorado and Wyoming. Capturing emotional moments that last a lifetime.",
  keywords: ["Colorado Photographer", "Wyoming Photographer", "Wedding Photography", "Lifestyle Photography", "Western Lifestyle", "Family Portraits"],
};

export const viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.variable} ${cinzel.variable} font-sans antialiased bg-black text-ivory min-h-screen flex flex-col`}>
        <LayoutWrapper>
          {children}
        </LayoutWrapper>
      </body>
    </html>
  );
}
