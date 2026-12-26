
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({
  children,
  params,
}: Props) {
  const { locale } = await params;

  return (
    <div lang={locale} dir={locale === "fa" ? "rtl" : "ltr"}>
      {children}
    </div>
  );
}
