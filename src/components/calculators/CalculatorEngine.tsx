"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Calculator, RefreshCw, Share2, CheckCheck } from "lucide-react";
import InputField from "@/components/calculators/InputField";
import ResultCard from "@/components/calculators/ResultCard";
import CurrencySelect from "@/components/calculators/CurrencySelect";
import Button from "@/components/ui/Button";
import { CalculatorField } from "@/types";
import { useDictionary } from "@/i18n/client";
import type { CurrencyCode } from "@/lib/currency";

interface ResultItem {
  label: string;
  value: string;
  highlight?: boolean;
  color?: "blue" | "purple" | "cyan" | "green";
  description?: string;
}

interface CalculatorEngineProps {
  fields: CalculatorField[];
  calculate: (inputs: Record<string, number | string>) => ResultItem[];
  title: string;
  currency: CurrencyCode;
  onCurrencyChange: (currency: CurrencyCode) => void;
}

export default function CalculatorEngine({
  fields,
  calculate,
  title,
  currency,
  onCurrencyChange,
}: CalculatorEngineProps) {
  const dict = useDictionary();
  const initialValues = Object.fromEntries(
    fields.map((f) => [f.id, f.defaultValue ?? ""])
  );

  const [values, setValues] = useState<Record<string, number | string>>(initialValues);
  const [results, setResults] = useState<ResultItem[]>([]);
  const [hasCalculated, setHasCalculated] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = useCallback((id: string, value: string) => {
    setValues((prev) => ({
      ...prev,
      [id]: value,
    }));
  }, []);

  const handleCalculate = () => {
    const numericValues = Object.fromEntries(
      Object.entries(values).map(([k, v]) => {
        const field = fields.find((f) => f.id === k);
        if (field?.type === "select") return [k, v];
        const num = parseFloat(String(v));
        return [k, isNaN(num) ? 0 : num];
      })
    );

    const newResults = calculate({ ...numericValues, _currency: currency });
    setResults(newResults);
    setHasCalculated(true);
  };

  const handleReset = () => {
    setValues(initialValues);
    setResults([]);
    setHasCalculated(false);
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  return (
    <div className="space-y-6">
      <div className="glass-strong rounded-2xl gradient-border overflow-hidden">
        <div className="flex items-center gap-2.5 px-6 py-4 border-b border-white/8">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <Calculator className="w-4 h-4 text-white" />
          </div>
          <h2 className="font-semibold text-white">{title}</h2>
        </div>

        <div className="p-6">
          <div className="mb-6 pb-6 border-b border-white/6">
            <CurrencySelect value={currency} onChange={onCurrencyChange} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
            {fields.map((field) => (
              <div
                key={field.id}
                className={field.type === "range" ? "sm:col-span-2" : ""}
              >
                <InputField
                  field={field}
                  value={values[field.id] ?? ""}
                  onChange={handleChange}
                />
              </div>
            ))}
          </div>

          <div className="flex gap-3">
            <Button
              variant="primary"
              onClick={handleCalculate}
              fullWidth
              size="md"
            >
              <Calculator className="w-4 h-4" />
              {dict.calculatorPage.calculate}
            </Button>
            {hasCalculated && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex gap-2"
              >
                <Button variant="secondary" size="md" onClick={handleReset}>
                  <RefreshCw className="w-4 h-4" />
                </Button>
                <Button variant="secondary" size="md" onClick={handleShare}>
                  {copied ? (
                    <CheckCheck className="w-4 h-4 text-green-400" />
                  ) : (
                    <Share2 className="w-4 h-4" />
                  )}
                </Button>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      <ResultCard results={results} visible={hasCalculated} title={dict.calculatorPage.yourResults} />
    </div>
  );
}
