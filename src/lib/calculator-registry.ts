import { CalculatorField } from "@/types";

export type ResultItem = {
  label: string;
  value: string;
  highlight?: boolean;
  color?: "blue" | "purple" | "cyan" | "green";
  description?: string;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyInputs = any;

export interface CalculatorModule {
  fields: CalculatorField[];
  calculate: (inputs: AnyInputs) => ResultItem[];
}

export async function loadCalculator(slug: string): Promise<CalculatorModule | null> {
  try {
    switch (slug) {
      case "compound-interest":
        return await import("@/lib/calculators/compound-interest") as CalculatorModule;
      case "mortgage":
        return await import("@/lib/calculators/mortgage") as CalculatorModule;
      case "salary-after-tax":
        return await import("@/lib/calculators/salary-after-tax") as CalculatorModule;
      case "roi-calculator":
        return await import("@/lib/calculators/roi-calculator") as CalculatorModule;
      case "retirement-savings":
        return await import("@/lib/calculators/retirement-savings") as CalculatorModule;
      case "freelance-rate":
        return await import("@/lib/calculators/freelance-rate") as CalculatorModule;
      case "loan-payment":
        return await import("@/lib/calculators/loan-payment") as CalculatorModule;
      case "ai-cost-estimator":
        return await import("@/lib/calculators/ai-cost-estimator") as CalculatorModule;
      default:
        return null;
    }
  } catch {
    return null;
  }
}
