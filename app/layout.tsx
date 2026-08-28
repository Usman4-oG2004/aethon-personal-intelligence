import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "AETHON | Personal Intelligence Engine",
  description: "High-Precision Cognitive, Behavioral, and Relational Intelligence Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.variable} ${jetbrainsMono.variable} antialiased min-h-screen bg-background text-zinc-100 flex flex-col`}>
        <Navbar />
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {children}
        </main>
        <footer className="border-t border-[#121218] bg-[#030304] py-6 text-center font-mono text-[10px] text-zinc-500">
          <div>AETHON PERSONAL INTELLIGENCE PLATFORM // SECURE DATA PROTOCOL ENABLED</div>
          <div className="mt-1">DETERMINISTIC COGNITIVE MODULATION V1.0-MVP</div>
        </footer>
      </body>
    </html>
  );
}
