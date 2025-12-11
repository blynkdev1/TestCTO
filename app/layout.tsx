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
  title: "Brand - Build Something Amazing",
  description: "Transform your ideas into reality. Professional web development and design services.",
  keywords: "web development, design, consulting, mobile app, portfolio",
  authors: [{ name: "Brand" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://example.com",
    siteName: "Brand",
    title: "Brand - Build Something Amazing",
    description: "Transform your ideas into reality. Professional web development and design services.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Brand - Build Something Amazing",
    description: "Transform your ideas into reality. Professional web development and design services.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
