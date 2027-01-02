import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "@/component/comman/Footer";
import Navbar from "@/component/comman/Navbar";
import { Suspense } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap"
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "LearnHub | Online Learning Platform",
    template: "%s | LearnHub",
  },
  description:
    "LearnHub is an online learning platform that provides courses, video lessons, learning materials, and interactive quizzes to enhance your learning experience.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Suspense fallback={<div>loading...</div>}>
          {/* Navbar */}
          <Navbar />
        </Suspense>


        {children}

        {/* Footer */}
        <Footer />
      </body>
    </html>
  );
}
