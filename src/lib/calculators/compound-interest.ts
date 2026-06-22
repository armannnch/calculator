import { CalculatorField } from "@/types";
import { formatMoney, getCalcCurrency, type CurrencyCode } from "@/lib/currency";

export const fields: CalculatorField[] = [
  {
    id: "principal",
    label: "Initial Investment",
    type: "number",
    placeholder: "10000",
    min: 0,
    defaultValue: 10000,
    prefix: "$",
    helpText: "The amount of money you start with",
  },
  {
    id: "monthlyContribution",
    label: "Monthly Contribution",
    type: "number",
    placeholder: "500",
    min: 0,
    defaultValue: 500,
    prefix: "$",
    helpText: "Additional amount added each month",
  },
  {
    id: "rate",
    label: "Annual Interest Rate",
    type: "number",
    placeholder: "7",
    min: 0,
    max: 100,
    step: 0.1,
    defaultValue: 7,
    suffix: "%",
  },
  {
    id: "years",
    label: "Time Period",
    type: "range",
    min: 1,
    max: 50,
    step: 1,
    defaultValue: 20,
    suffix: " yrs",
  },
  {
    id: "compoundFrequency",
    label: "Compound Frequency",
    type: "select",
    defaultValue: "12",
    options: [
      { value: "1", label: "Annually" },
      { value: "4", label: "Quarterly" },
      { value: "12", label: "Monthly" },
      { value: "365", label: "Daily" },
    ],
  },
];

interface Inputs {
  principal: number;
  monthlyContribution: number;
  rate: number;
  years: number;
  compoundFrequency: number;
  _currency?: CurrencyCode;
}

export function calculate(inputs: Inputs) {
  const { principal, monthlyContribution, rate, years, compoundFrequency } = inputs;
  const currency = getCalcCurrency(inputs);
  const r = rate / 100 / compoundFrequency;
  const n = compoundFrequency * years;

  const principalGrowth = principal * Math.pow(1 + r, n);

  const contributionGrowth =
    monthlyContribution > 0
      ? monthlyContribution *
        ((Math.pow(1 + r, n) - 1) / r) *
        (compoundFrequency / 12)
      : 0;

  const totalValue = principalGrowth + contributionGrowth;
  const totalContributions = principal + monthlyContribution * 12 * years;
  const totalInterest = totalValue - totalContributions;

  return [
    {
      label: "Final Balance",
      value: formatMoney(totalValue, currency),
      highlight: true,
      color: "blue" as const,
    },
    {
      label: "Total Interest Earned",
      value: formatMoney(totalInterest, currency),
      color: "cyan" as const,
      description: "The total earnings from compound interest",
    },
    {
      label: "Total Contributions",
      value: formatMoney(totalContributions, currency),
      description: "Your initial + monthly deposits over time",
    },
    {
      label: "Return on Investment",
      value: `${((totalInterest / totalContributions) * 100).toFixed(1)}%`,
      color: "purple" as const,
    },
  ];
}
