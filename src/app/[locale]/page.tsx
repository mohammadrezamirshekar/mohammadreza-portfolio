
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PortfolioClient from "./PortfolioClient";

type Props = {
  params: Promise<{ locale: string }>;
};

const siteUrl = "https://mohammadreza-portfolio-iota.vercel.app";

export function generateStaticParams() {
  return [{ locale: "fa" }, { locale: "en" }];
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { locale } = await params;

  if (locale !== "fa" && locale !== "en") {
    return {};
  }

  const isPersian = locale === "fa";

  const title = isPersian
    ? "محمدرضا میرشکار | مهندس هوش مصنوعی"
    : "Mohammadreza Mirshekar | AI Engineer";

  const description = isPersian
    ? "وب‌سایت رسمی محمدرضا میرشکار، مهندس هوش مصنوعی؛ متخصص پایتون، یادگیری ماشین، یادگیری عمیق و توسعه عامل‌های هوشمند."
    : "Official portfolio of Mohammadreza Mirshekar, AI Engineer focused on Python, Machine Learning, Deep Learning, and AI Agents.";

  const imageUrl = `${siteUrl}/og-image.png`;

  return {
    title,
    description,

    alternates: {
      canonical: `/${locale}`,
      languages: {
        fa: "/fa",
        en: "/en",
      },
    },

    openGraph: {
      title,
      description,
      url: `${siteUrl}/${locale}`,
      siteName: "Mohammadreza Mirshekar Portfolio",
      type: "website",
      locale: isPersian ? "fa_IR" : "en_US",
      images: [
        {
          url: imageUrl,
          width: 1648,
          height: 912,
          alt: "Mohammadreza Mirshekar - AI Engineer",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export default async function LocalizedPage({ params }: Props) {
  const { locale } = await params;

  if (locale !== "fa" && locale !== "en") {
    notFound();
  }

  const isPersian = locale === "fa";

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: "Mohammadreza Mirshekar",
    alternateName: "محمدرضا میرشکار",
    url: siteUrl,
    image: `${siteUrl}/og-image.png`,
    jobTitle: isPersian ? "مهندس هوش مصنوعی" : "AI Engineer",
    description: isPersian
      ? "مهندس هوش مصنوعی با تمرکز بر پایتون، یادگیری ماشین، یادگیری عمیق و عامل‌های هوشمند."
      : "AI Engineer focused on Python, Machine Learning, Deep Learning, and AI Agents.",
    knowsAbout: [
      "Artificial Intelligence",
      "Machine Learning",
      "Deep Learning",
      "Python",
      "AI Agents",
      "Natural Language Processing",
      "Software Engineering",
    ],
    sameAs: [
      "https://www.instagram.com/mamareza.ai/",
      "https://www.instagram.com/mhmmdrza.ml/",
      "https://t.me/mhmmdrza_ml",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema),
        }}
      />

      <PortfolioClient initialLanguage={locale} />
    </>
  );
}
