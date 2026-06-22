"use client";

import { Coins } from "lucide-react";
import {
  CURRENCY_META,
  CURRENCIES,
  type CurrencyCode,
} from "@/lib/currency";
import { useDictionary } from "@/i18n/client";
import { cn } from "@/lib/utils";

interface CurrencySelectProps {
  value: CurrencyCode;
  onChange: (currency: CurrencyCode) => void;
  className?: string;
}

export default function CurrencySelect({ value, onChange, className }: CurrencySelectProps) {
  const dict = useDictionary();

  return (
    <div className={cn("space-y-1.5", className)}>
      <label className="flex items-center gap-1.5 text-sm font-medium text-white/70">
        <Coins className="w-3.5 h-3.5 text-blue-400/70" />
        {dict.currency.label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as CurrencyCode)}
        className={cn(
          "w-full sm:w-auto min-w-[160px] calc-input rounded-xl px-4 py-2.5 text-sm",
          "bg-white/4 border border-white/10 text-white",
          "focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/10",
          "transition-all duration-200 cursor-pointer"
        )}
      >
        {CURRENCIES.map((code) => (
          <option key={code} value={code} className="bg-[#0a0a0f]">
            {dict.currency[code]} ({CURRENCY_META[code].symbol})
          </option>
        ))}
      </select>
    </div>
  );
}
