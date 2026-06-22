"use client";

import { CalculatorField } from "@/types";
import { cn } from "@/lib/utils";

interface InputFieldProps {
  field: CalculatorField;
  value: string | number;
  onChange: (id: string, value: string) => void;
}

export default function InputField({ field, value, onChange }: InputFieldProps) {
  if (field.type === "select") {
    return (
      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-white/70">
          {field.label}
        </label>
        <select
          value={value}
          onChange={(e) => onChange(field.id, e.target.value)}
          className={cn(
            "w-full calc-input rounded-xl px-4 py-3 text-sm",
            "bg-white/4 border border-white/10 text-white",
            "focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/10",
            "transition-all duration-200"
          )}
        >
          {field.options?.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-[#0a0a0f]">
              {opt.label}
            </option>
          ))}
        </select>
        {field.helpText && (
          <p className="text-xs text-white/30">{field.helpText}</p>
        )}
      </div>
    );
  }

  if (field.type === "range") {
    return (
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-white/70">{field.label}</label>
          <span className="text-sm font-semibold text-blue-400">
            {field.prefix}{value}{field.suffix}
          </span>
        </div>
        <input
          type="range"
          min={field.min}
          max={field.max}
          step={field.step}
          value={value}
          onChange={(e) => onChange(field.id, e.target.value)}
          className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer accent-blue-500"
        />
        <div className="flex justify-between text-xs text-white/20">
          <span>{field.prefix}{field.min}{field.suffix}</span>
          <span>{field.prefix}{field.max}{field.suffix}</span>
        </div>
        {field.helpText && (
          <p className="text-xs text-white/30">{field.helpText}</p>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-white/70">{field.label}</label>
      <div className="relative">
        {field.prefix && (
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30 text-sm font-medium">
            {field.prefix}
          </span>
        )}
        <input
          type="number"
          min={field.min}
          max={field.max}
          step={field.step}
          value={value}
          placeholder={field.placeholder}
          onChange={(e) => onChange(field.id, e.target.value)}
          className={cn(
            "w-full calc-input rounded-xl py-3 text-sm",
            field.prefix ? "pl-8 pr-4" : "px-4",
            field.suffix ? "pr-12" : ""
          )}
        />
        {field.suffix && (
          <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/30 text-sm">
            {field.suffix}
          </span>
        )}
      </div>
      {field.helpText && (
        <p className="text-xs text-white/30">{field.helpText}</p>
      )}
    </div>
  );
}
