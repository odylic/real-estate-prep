import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "California Real Estate Exam Prep",
  description: "Practice questions for the California real estate salesperson exam",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <nav className="bg-slate-800 text-white p-4 border-b border-slate-700">
          <div className="max-w-4xl mx-auto flex gap-6">
            <Link href="/" className="font-bold hover:text-blue-400">
              Home
            </Link>
            <Link href="/study" className="hover:text-blue-400">
              Study Guide
            </Link>
            <Link href="/practice" className="hover:text-blue-400">
              Practice Quiz
            </Link>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
