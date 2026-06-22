import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { LocaleProvider } from "@/i18n/client";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AnimatedBackground from "@/components/ui/AnimatedBackground";
import { WebsiteJsonLd } from "@/components/seo/JsonLd";
import LocaleHtml from "@/components/layout/LocaleHtml";

interface Props {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const dict = await getDictionary(locale as Locale);

  return {
    title: {
      default: dict.meta.siteTitle,
      template: `%s | CalcHub`,
    },
    description: dict.meta.siteDescription,
    openGraph: {
      type: "website",
      locale: locale === "ru" ? "ru_RU" : locale === "hy" ? "hy_AM" : "en_US",
      url: `https://calchub.io/${locale}`,
      siteName: "CalcHub",
      title: dict.meta.siteTitle,
      description: dict.meta.siteDescription,
    },
    alternates: {
      languages: {
        en: "https://calchub.io/en",
        ru: "https://calchub.io/ru",
        hy: "https://calchub.io/hy",
      },
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  const dict = await getDictionary(locale as Locale);

  return (
    <LocaleProvider locale={locale as Locale} dict={dict}>
      <LocaleHtml locale={locale} />
      <WebsiteJsonLd />
      <AnimatedBackground />
      <div className="relative z-10">
        <Navbar />
        <main>{children}</main>
        <Footer locale={locale as Locale} />
      </div>
    </LocaleProvider>
  );
}
