import { CalculatorField } from "@/types";
import { formatNumber } from "@/lib/utils";
import {
  formatUsdAsCurrency,
  formatSmallUsdAsCurrency,
  getCalcCurrency,
  type CurrencyCode,
} from "@/lib/currency";

export const fields: CalculatorField[] = [
  {
    id: "model",
    label: "AI Model",
    type: "select",
    defaultValue: "gpt-4o",
    options: [
      { value: "gpt-5", label: "OpenAI GPT-5" },
      { value: "gpt-4o", label: "OpenAI GPT-4o" },
      { value: "gpt-4o-mini", label: "OpenAI GPT-4o Mini" },
      { value: "gpt-3.5-turbo", label: "OpenAI GPT-3.5 Turbo" },
      { value: "claude-4-5-sonnet", label: "Anthropic Claude 4.5 Sonnet" },
      { value: "claude-4-sonnet", label: "Anthropic Claude 4 Sonnet" },
      { value: "claude-3-5-sonnet", label: "Anthropic Claude 3.5 Sonnet" },
      { value: "claude-3-haiku", label: "Anthropic Claude 3 Haiku" },
      { value: "gemini-3-pro", label: "Google Gemini 3 Pro" },
      { value: "gemini-2-pro", label: "Google Gemini 2 Pro" },
      { value: "gemini-2-flash", label: "Google Gemini 2 Flash" },
      { value: "gemini-1.5-pro", label: "Google Gemini 1.5 Pro" },
      { value: "gemini-1.5-flash", label: "Google Gemini 1.5 Flash" },
    ],
  },
  {
    id: "requestsPerDay",
    label: "API Requests Per Day",
    type: "number",
    placeholder: "1000",
    min: 1,
    defaultValue: 1000,
    helpText: "Average number of API calls per day",
  },
  {
    id: "avgInputTokens",
    label: "Average Input Tokens Per Request",
    type: "number",
    placeholder: "500",
    min: 1,
    defaultValue: 500,
    helpText: "~750 words = 1000 tokens",
  },
  {
    id: "avgOutputTokens",
    label: "Average Output Tokens Per Request",
    type: "number",
    placeholder: "300",
    min: 1,
    defaultValue: 300,
  },
];

/** Pricing per 1M tokens in USD */
const modelPricing: Record<string, { input: number; output: number; name: string }> = {
  "gpt-5": { input: 15.0, output: 60.0, name: "GPT-5" },
  "gpt-4o": { input: 5.0, output: 15.0, name: "GPT-4o" },
  "gpt-4o-mini": { input: 0.15, output: 0.6, name: "GPT-4o Mini" },
  "gpt-3.5-turbo": { input: 0.5, output: 1.5, name: "GPT-3.5 Turbo" },
  "claude-4-5-sonnet": { input: 5.0, output: 25.0, name: "Claude 4.5 Sonnet" },
  "claude-4-sonnet": { input: 3.5, output: 18.0, name: "Claude 4 Sonnet" },
  "claude-3-5-sonnet": { input: 3.0, output: 15.0, name: "Claude 3.5 Sonnet" },
  "claude-3-haiku": { input: 0.25, output: 1.25, name: "Claude 3 Haiku" },
  "gemini-3-pro": { input: 7.0, output: 21.0, name: "Gemini 3 Pro" },
  "gemini-2-pro": { input: 2.5, output: 10.0, name: "Gemini 2 Pro" },
  "gemini-2-flash": { input: 0.1, output: 0.4, name: "Gemini 2 Flash" },
  "gemini-1.5-pro": { input: 3.5, output: 10.5, name: "Gemini 1.5 Pro" },
  "gemini-1.5-flash": { input: 0.075, output: 0.3, name: "Gemini 1.5 Flash" },
};

interface Inputs {
  model: string;
  requestsPerDay: number;
  avgInputTokens: number;
  avgOutputTokens: number;
  _currency?: CurrencyCode;
}

export function calculate(inputs: Inputs) {
  const { model, requestsPerDay, avgInputTokens, avgOutputTokens } = inputs;
  const currency = getCalcCurrency(inputs);
  const pricing = modelPricing[model] ?? modelPricing["gpt-4o"];

  const dailyInputTokens = requestsPerDay * avgInputTokens;
  const dailyOutputTokens = requestsPerDay * avgOutputTokens;

  const dailyCostUsd =
    (dailyInputTokens / 1_000_000) * pricing.input +
    (dailyOutputTokens / 1_000_000) * pricing.output;

  const monthlyCostUsd = dailyCostUsd * 30;
  const annualCostUsd = dailyCostUsd * 365;
  const costPerRequestUsd = dailyCostUsd / requestsPerDay;

  const fmt = (usd: number) => formatUsdAsCurrency(usd, currency);

  return [
    {
      label: "Monthly Cost",
      value: fmt(monthlyCostUsd),
      highlight: true,
      color: "blue" as const,
    },
    {
      label: "Daily Cost",
      value: fmt(dailyCostUsd),
      color: "cyan" as const,
    },
    {
      label: "Annual Cost",
      value: fmt(annualCostUsd),
      color: "purple" as const,
    },
    {
      label: "Cost Per Request",
      value: formatSmallUsdAsCurrency(costPerRequestUsd, currency),
      description: "Cost per individual API call",
    },
    {
      label: "Daily Token Usage",
      value: `${formatNumber(dailyInputTokens + dailyOutputTokens, 0)} tokens`,
    },
    {
      label: "Model",
      value: pricing.name,
    },
  ];
}
