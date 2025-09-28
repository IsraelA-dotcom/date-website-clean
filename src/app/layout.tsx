import type { Metadata } from "next";
import { Inter, Playfair_Display } from 'next/font/google';
import "./globals.css";
import Link from 'next/link';
import AuthButton from "@/components/AuthButton";

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  title: "LuxeMatch - Where Ambition Meets Attraction",
  description: "An exclusive community for driven individuals to form meaningful relationships.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${playfair.variable} font-sans bg-brand-cream text-brand-navy antialiased`}
      >
        {/* The main navigation will be part of the page content for the landing page */}
        <main className="w-full">
          {children}
        </main>

      </body>
    </html>
  );
}
