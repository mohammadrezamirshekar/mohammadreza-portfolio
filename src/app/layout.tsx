
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://mohammadreza-portfolio-iota.vercel.app";

const siteTitle = "Mohammadreza Mirshekar | AI Engineer";

const siteDescription =
  "Mohammadreza Mirshekar is an AI Engineer focused on Artificial Intelligence, Machine Learning, AI Agents, and intelligent software engineering. Explore his projects and technical work.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: siteTitle,
    template: "%s | Mohammadreza Mirshekar",
  },

  description: siteDescription,

  applicationName: "Mohammadreza Mirshekar Portfolio",

  authors: [{ name: "Mohammadreza Mirshekar" }],

  creator: "Mohammadreza Mirshekar",
  publisher: "Mohammadreza Mirshekar",

  keywords: [
    "Mohammadreza Mirshekar",
    "محمدرضا میرشکار",
    "مهندس هوش مصنوعی",
    "برنامه نویس پایتون",
    "آموزش پایتون",
    "انجام پروژه پایتون",
    "انجام پروژه هوش مصنوعی",
    "Artificial Intelligence",
    "Machine Learning",
    "Deep Learning",
    "AI Agents",
    "Python Developer",
  ],

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    title: siteTitle,
    description: siteDescription,
    siteName: "Mohammadreza Mirshekar Portfolio",
    locale: "en_US",
    alternateLocale: ["fa_IR"],
    type: "website",
    url: siteUrl,
  },

  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
