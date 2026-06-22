"use client";

import { useState, useEffect, useMemo } from "react";
import CalculatorEngine from "@/components/calculators/CalculatorEngine";
import { CalculatorModule } from "@/lib/calculator-registry";
import { CalculatorCardSkeleton } from "@/components/ui/LoadingSkeleton";
import { useDictionary } from "@/i18n/client";
import { getLocalizedFieldLabels } from "@/lib/localized-data";
import { applyCurrencyPrefix, DEFAULT_CURRENCY, type CurrencyCode } from "@/lib/currency";
import { CalculatorField } from "@/types";

interface CalculatorEngineWrapperProps {
  slug: string;
  title: string;
}

async function importCalculator(slug: string): Promise<CalculatorModule | null> {
  switch (slug) {
    case "compound-interest":
      return import("@/lib/calculators/compound-interest") as unknown as CalculatorModule;
    case "mortgage":
      return import("@/lib/calculators/mortgage") as unknown as CalculatorModule;
    case "salary-after-tax":
      return import("@/lib/calculators/salary-after-tax") as unknown as CalculatorModule;
    case "roi-calculator":
      return import("@/lib/calculators/roi-calculator") as unknown as CalculatorModule;
    case "retirement-savings":
      return import("@/lib/calculators/retirement-savings") as unknown as CalculatorModule;
    case "freelance-rate":
      return import("@/lib/calculators/freelance-rate") as unknown as CalculatorModule;
    case "loan-payment":
      return import("@/lib/calculators/loan-payment") as unknown as CalculatorModule;
    case "ai-cost-estimator":
      return import("@/lib/calculators/ai-cost-estimator") as unknown as CalculatorModule;
    default:
      return null;
  }
}

function localizeFields(
  fields: CalculatorField[],
  slug: string,
  currency: CurrencyCode,
  dict: ReturnType<typeof useDictionary>
): CalculatorField[] {
  const fieldLabels = getLocalizedFieldLabels(slug, dict);
  const selectOptions = dict.calculatorSelectOptions?.[slug];

  const labeled = fields.map((field) => {
    let localized: CalculatorField = {
      ...field,
      label: fieldLabels[field.id] ?? field.label,
    };

    if (localized.type === "select" && localized.options && selectOptions?.[field.id]) {
      const labels = selectOptions[field.id];
      localized = {
        ...localized,
        options: localized.options.map((opt) => ({
          ...opt,
          label: labels[opt.value] ?? opt.label,
        })),
      };
    }

    return localized;
  });

  return applyCurrencyPrefix(labeled, currency);
}

export default function CalculatorEngineWrapper({ slug, title }: CalculatorEngineWrapperProps) {
  const dict = useDictionary();
  const [module, setModule] = useState<CalculatorModule | null>(null);
  const [currency, setCurrency] = useState<CurrencyCode>(DEFAULT_CURRENCY);

  useEffect(() => {
    importCalculator(slug).then(setModule);
  }, [slug]);

  const localizedFields = useMemo(() => {
    if (!module) return [];
    return localizeFields(module.fields, slug, currency, dict);
  }, [module, slug, currency, dict]);

  if (!module) {
    return <CalculatorCardSkeleton />;
  }

  return (
    <CalculatorEngine
      fields={localizedFields}
      currency={currency}
      onCurrencyChange={setCurrency}
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      calculate={module.calculate as (inputs: Record<string, any>) => ReturnType<CalculatorModule["calculate"]>}
      title={title}
    />
  );
}
