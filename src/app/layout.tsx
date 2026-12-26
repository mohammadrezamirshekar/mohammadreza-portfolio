import type { Metadata } from "next";
import type { ReactNode } from "react";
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

const siteTitle =
  "Mohammadreza Mirshekar | AI Engineer | محمدرضا میرشکار";

const siteDescription =
  "Mohammadreza Mirshekar (محمدرضا میرشکار), AI Engineer specializing in Artificial Intelligence, Machine Learning, Deep Learning, Python, AI Agents and intelligent software engineering. مهندس هوش مصنوعی و متخصص یادگیری ماشین و پایتون.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Mohammadreza Mirshekar",
  },
  description: siteDescription,
  applicationName: "Mohammadreza Mirshekar Portfolio",
  authors: [
    {
      name: "Mohammadreza Mirshekar",
      url: siteUrl,
    },
  ],
  creator: "Mohammadreza Mirshekar",
  publisher: "Mohammadreza Mirshekar",
  keywords: [
    "Mohammadreza Mirshekar",
    "محمدرضا میرشکار",
    "Mohammadreza Mirshekar AI",
    "AI Engineer",
    "مهندس هوش مصنوعی",
    "متخصص هوش مصنوعی",
    "Artificial Intelligence",
    "هوش مصنوعی",
    "Machine Learning",
    "یادگیری ماشین",
    "Deep Learning",
    "یادگیری عمیق",
    "Python Developer",
    "برنامه نویس پایتون",
    "AI Agents",
    "Data Science",
    "علم داده",
    "Search Ranking",
    "LightGBM",
    "Next.js",
    "Software Engineering",
  ],
  category: "technology",
  alternates: {
    canonical: "/",
  },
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
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: "Mohammadreza Mirshekar",
  alternateName: [
    "محمدرضا میرشکار",
    "Mohammadreza Mirshekar",
  ],
  url: siteUrl,
  jobTitle: "AI Engineer",
  description: siteDescription,
  knowsAbout: [
    "Artificial Intelligence",
    "Machine Learning",
    "Deep Learning",
    "Python",
    "AI Agents",
    "Data Science",
    "Search Ranking",
    "Software Engineering",
  ],
  sameAs: [
    "https://github.com/mohammadrezamirshekar",
    "https://www.linkedin.com/in/mohammadreza-mirshekar-7a4068324/",
    "https://www.instagram.com/mamareza.ai/",
    "https://t.me/mhmmdrza_ml",
  ],
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema),
          }}
        />
        {children}
      </body>
    </html>
  );
}
