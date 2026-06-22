import { Calculator } from "@/types";
import type { Dictionary } from "@/i18n/types";
import type { Locale } from "@/i18n/config";
import { calculators, getCalculatorBySlug } from "@/data/calculators";

export function getLocalizedCalculators(dict: Dictionary): Calculator[] {
  return calculators.map((calc) => {
    const trans = dict.calculators[calc.slug];
    if (!trans) return calc;
    return {
      ...calc,
      title: trans.title,
      description: trans.description,
      shortDescription: trans.shortDescription,
      metaTitle: trans.metaTitle,
      metaDescription: trans.metaDescription,
      tags: trans.tags,
    };
  });
}

export function getLocalizedCalculator(
  slug: string,
  dict: Dictionary
): Calculator | undefined {
  const base = getCalculatorBySlug(slug);
  if (!base) return undefined;
  const trans = dict.calculators[slug];
  if (!trans) return base;
  return {
    ...base,
    title: trans.title,
    description: trans.description,
    shortDescription: trans.shortDescription,
    metaTitle: trans.metaTitle,
    metaDescription: trans.metaDescription,
    tags: trans.tags,
  };
}

export function getCategoryLabel(
  category: string,
  dict: Dictionary
): string {
  return (
    dict.categories_labels[category as keyof Dictionary["categories_labels"]] ??
    category
  );
}

export function getLocalizedFieldLabels(
  slug: string,
  dict: Dictionary
): Record<string, string> {
  return dict.calculatorFields[slug] ?? {};
}
