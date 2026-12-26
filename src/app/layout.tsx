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

const siteTitle = "محمدرضا میرشکار | مهندس هوش مصنوعی";
const siteDescription =
  "وب‌سایت رسمی محمدرضا میرشکار (Mohammadreza Mirshekar)، مهندس هوش مصنوعی فعال در زمینه برنامه‌نویسی پایتون، یادگیری ماشین، یادگیری عمیق و توسعه عامل‌های هوشمند. Official portfolio of Mohammadreza Mirshekar, AI Engineer.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s",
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
    "محمدرضا میرشکار",
    "محمد رضا میرشکار",
    "Mohammadreza Mirshekar",
    "مهندس هوش مصنوعی",
    "متخصص هوش مصنوعی",
    "برنامه نویس پایتون",
    "یادگیری ماشین",
    "یادگیری عمیق",
    "هوش مصنوعی",
    "عامل های هوشمند",
    "علم داده",
    "AI Engineer",
    "Python Developer",
    "Artificial Intelligence",
    "Machine Learning",
    "Deep Learning",
    "AI Agents",
    "Data Science",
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
    siteName: "Mohammadreza Mirshekar | محمدرضا میرشکار",
    locale: "fa_IR",
    alternateLocale: ["en_US"],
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
  alternateName: ["محمدرضا میرشکار", "محمد رضا میرشکار"],
  url: siteUrl,
  jobTitle: "AI Engineer",
  description: siteDescription,
  knowsAbout: [
    "Artificial Intelligence",
    "هوش مصنوعی",
    "Machine Learning",
    "یادگیری ماشین",
    "Deep Learning",
    "یادگیری عمیق",
    "Python",
    "برنامه نویسی پایتون",
    "AI Agents",
    "Data Science",
    "علم داده",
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
