import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"] });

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
    <html lang="en" className="scroll-smooth">
      <body className={cn(inter.className, "bg-[#030303] text-zinc-100 antialiased selection:bg-sky-300/20")}> 
        {children}
      </body>
    </html>
  );
}
