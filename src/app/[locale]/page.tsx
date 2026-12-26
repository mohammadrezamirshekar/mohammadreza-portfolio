
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PortfolioClient from "./PortfolioClient";

type Props = {
  params: Promise<{ locale: string }>;
};

const BASE_URL = "https://mohammadreza-portfolio-iota.vercel.app";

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

  return {
    title,
    description,

    alternates: {
      canonical: `${BASE_URL}/${locale}`,
      languages: {
        fa: `${BASE_URL}/fa`,
        en: `${BASE_URL}/en`,
        "x-default": `${BASE_URL}/en`,
      },
    },

    openGraph: {
      title,
      description,
      url: `${BASE_URL}/${locale}`,
      siteName: "Mohammadreza Mirshekar",
      type: "website",
      locale: isPersian ? "fa_IR" : "en_US",
    },
  };
}

export default async function LocalizedPage({ params }: Props) {
  const { locale } = await params;

  if (locale !== "fa" && locale !== "en") {
    notFound();
  }

  return <PortfolioClient initialLanguage={locale} />;
}
