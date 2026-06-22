import { CalculatorField } from "@/types";
import { formatPercent } from "@/lib/utils";
import { formatMoney, getCalcCurrency, type CurrencyCode } from "@/lib/currency";

export const fields: CalculatorField[] = [
  {
    id: "initialInvestment",
    label: "Initial Investment",
    type: "number",
    placeholder: "10000",
    min: 0,
    defaultValue: 10000,
    prefix: "$",
  },
  {
    id: "finalValue",
    label: "Final Value / Revenue Generated",
    type: "number",
    placeholder: "15000",
    min: 0,
    defaultValue: 15000,
    prefix: "$",
    helpText: "Total return or revenue from the investment",
  },
  {
    id: "additionalCosts",
    label: "Additional Costs",
    type: "number",
    placeholder: "0",
    min: 0,
    defaultValue: 0,
    prefix: "$",
    helpText: "Any extra costs beyond the initial investment",
  },
  {
    id: "timePeriod",
    label: "Investment Period (months)",
    type: "range",
    min: 1,
    max: 120,
    step: 1,
    defaultValue: 12,
    suffix: " mo",
  },
];

interface Inputs {
  initialInvestment: number;
  finalValue: number;
  additionalCosts: number;
  timePeriod: number;
  _currency?: CurrencyCode;
}

export function calculate(inputs: Inputs) {
  const { initialInvestment, finalValue, additionalCosts, timePeriod } = inputs;
  const currency = getCalcCurrency(inputs);
  const totalCost = initialInvestment + additionalCosts;
  const netProfit = finalValue - totalCost;
  const roi = (netProfit / totalCost) * 100;
  const annualizedRoi = (Math.pow(1 + roi / 100, 12 / timePeriod) - 1) * 100;

  return [
    {
      label: "Return on Investment (ROI)",
      value: formatPercent(roi),
      highlight: true,
      color: roi >= 0 ? ("blue" as const) : ("purple" as const),
    },
    {
      label: "Net Profit",
      value: formatMoney(netProfit, currency),
      color: "cyan" as const,
    },
    {
      label: "Annualized ROI",
      value: formatPercent(annualizedRoi),
      color: "purple" as const,
      description: "ROI normalized to a yearly basis",
    },
    {
      label: "Total Cost",
      value: formatMoney(totalCost, currency),
    },
    {
      label: "Profit Margin",
      value: formatPercent((netProfit / finalValue) * 100),
    },
    {
      label: "Return Multiple",
      value: `${(finalValue / totalCost).toFixed(2)}x`,
      description: "How many times the investment was returned",
    },
  ];
}
