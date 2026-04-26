import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "../lib/utils";
import ScrollProgress from "../components/ScrollProgress";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetBrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

export const metadata: Metadata = {
  title: "Nauman Shah | AI/ML Portfolio",
  description:
    "Premium portfolio for Nauman Shah - AI & Machine Learning Student, Google Student Ambassador, and SEO Specialist.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cn("scroll-smooth", inter.variable, jetBrainsMono.variable)}>
      <body className={cn(inter.className, "bg-[#09090b] text-zinc-100 antialiased selection:bg-indigo-400/25")}>
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
