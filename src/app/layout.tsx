import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { ToastProvider } from "@/components/Toast";
import Spotlight from "@/components/Spotlight";
import ScrollProgress from "@/components/ScrollProgress";
import Preloader from "@/components/Preloader";
import CustomCursor from "@/components/CustomCursor";
import SmoothScroll from "@/components/SmoothScroll";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Petchpram Sangbumrung | Frontend Developer & Software Developer",
  description:
    "Building scalable web and mobile applications with modern technologies. Specializing in React, React Native, Next.js, and TypeScript.",
  keywords: [
    "Frontend Developer",
    "Software Developer",
    "React",
    "Next.js",
    "TypeScript",
    "React Native",
  ],
  authors: [{ name: "Petchpram Sangbumrung" }],
  openGraph: {
    title: "Petchpram Sangbumrung | Frontend Developer & Software Developer",
    description:
      "Building scalable web and mobile applications with modern technologies.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <LanguageProvider>
          <ToastProvider>
            <Preloader />
            <SmoothScroll />
            <CustomCursor />
            <Spotlight />
            <ScrollProgress />
            {children}
          </ToastProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
