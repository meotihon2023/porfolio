import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Phan Công Minh - Frontend Developer Portfolio",
  description: "Professional portfolio of Phan Công Minh, Frontend Developer & Sub-Leader at Monstarlab. Specialized in React, Next.js, Vue.js, and modern web technologies.",
  keywords: ["Frontend Developer", "React", "Next.js", "Vue.js", "TypeScript", "Web Development"],
  authors: [{ name: "Phan Công Minh" }],
  openGraph: {
    title: "Phan Công Minh - Frontend Developer",
    description: "Professional Frontend Developer with expertise in React, Next.js, Vue.js, and modern web technologies",
    type: "website",
  },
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
        {children}
      </body>
    </html>
  );
}
