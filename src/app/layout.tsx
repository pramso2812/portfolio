import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/i18n/LanguageContext";
import Spotlight from "@/components/Spotlight";
import ScrollProgress from "@/components/ScrollProgress";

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
          <Spotlight />
          <ScrollProgress />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
