import { Metadata } from "next";
import { notFound } from "next/navigation";
import { calculators, getRelatedCalculators } from "@/data/calculators";
import { calculatorContent } from "@/data/calculator-content";
import CalculatorPageClient from "@/components/calculators/CalculatorPageClient";
import { getDictionary } from "@/i18n/get-dictionary";
import { locales, type Locale } from "@/i18n/config";
import { getLocalizedCalculator } from "@/lib/localized-data";

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  return locales.flatMap((locale) =>
    calculators.map((c) => ({ locale, slug: c.slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const dict = await getDictionary(locale as Locale);
  const calculator = getLocalizedCalculator(slug, dict);
  if (!calculator) return {};

  return {
    title: calculator.metaTitle,
    description: calculator.metaDescription,
    keywords: calculator.tags,
    openGraph: {
      title: calculator.metaTitle,
      description: calculator.metaDescription,
      url: `https://calchub.io/${locale}/calculators/${slug}`,
      type: "website",
    },
    alternates: {
      canonical: `https://calchub.io/${locale}/calculators/${slug}`,
      languages: {
        en: `https://calchub.io/en/calculators/${slug}`,
        ru: `https://calchub.io/ru/calculators/${slug}`,
        hy: `https://calchub.io/hy/calculators/${slug}`,
      },
    },
  };
}

export default async function CalculatorPage({ params }: Props) {
  const { locale, slug } = await params;
  const dict = await getDictionary(locale as Locale);
  const calculator = getLocalizedCalculator(slug, dict);

  if (!calculator) notFound();

  const relatedCalculators = getRelatedCalculators(calculator.relatedCalculators).map(
    (c) => getLocalizedCalculator(c.slug, dict)!
  );
  const content = dict.calculatorContent[slug] ??
    calculatorContent[slug] ?? {
      explanation: [
        {
          title: dict.calculatorPage.aboutCalculator,
          body: calculator.description,
        },
      ],
      faqs: [],
    };

  return (
    <CalculatorPageClient
      calculator={calculator}
      relatedCalculators={relatedCalculators}
      faqs={content.faqs}
      explanation={content.explanation}
    />
  );
}
