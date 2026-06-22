import { CalculatorField } from "@/types";
import { formatMoney, getCalcCurrency, type CurrencyCode } from "@/lib/currency";

export const fields: CalculatorField[] = [
  {
    id: "currentAge",
    label: "Current Age",
    type: "range",
    min: 18,
    max: 70,
    step: 1,
    defaultValue: 30,
    suffix: " yrs",
  },
  {
    id: "retirementAge",
    label: "Retirement Age",
    type: "range",
    min: 50,
    max: 80,
    step: 1,
    defaultValue: 65,
    suffix: " yrs",
  },
  {
    id: "currentSavings",
    label: "Current Retirement Savings",
    type: "number",
    placeholder: "50000",
    min: 0,
    defaultValue: 50000,
    prefix: "$",
  },
  {
    id: "monthlyContribution",
    label: "Monthly Contribution",
    type: "number",
    placeholder: "500",
    min: 0,
    defaultValue: 500,
    prefix: "$",
  },
  {
    id: "expectedReturn",
    label: "Expected Annual Return",
    type: "number",
    placeholder: "7",
    min: 0,
    max: 30,
    step: 0.5,
    defaultValue: 7,
    suffix: "%",
    helpText: "Historical S&P 500 average is ~10% (7% inflation-adjusted)",
  },
  {
    id: "desiredMonthlyIncome",
    label: "Desired Monthly Income in Retirement",
    type: "number",
    placeholder: "5000",
    min: 0,
    defaultValue: 5000,
    prefix: "$",
  },
];

interface Inputs {
  currentAge: number;
  retirementAge: number;
  currentSavings: number;
  monthlyContribution: number;
  expectedReturn: number;
  desiredMonthlyIncome: number;
  _currency?: CurrencyCode;
}

export function calculate(inputs: Inputs) {
  const { currentAge, retirementAge, currentSavings, monthlyContribution, expectedReturn, desiredMonthlyIncome } = inputs;
  const currency = getCalcCurrency(inputs);
  const years = Math.max(0, retirementAge - currentAge);
  const monthlyRate = expectedReturn / 100 / 12;
  const numMonths = years * 12;

  const savingsGrowth = currentSavings * Math.pow(1 + monthlyRate, numMonths);
  const contributionGrowth =
    monthlyRate > 0
      ? monthlyContribution * ((Math.pow(1 + monthlyRate, numMonths) - 1) / monthlyRate)
      : monthlyContribution * numMonths;

  const projectedBalance = savingsGrowth + contributionGrowth;

  // Using 4% safe withdrawal rule
  const safeMonthlyIncome = (projectedBalance * 0.04) / 12;
  const requiredNestEgg = desiredMonthlyIncome * 12 * 25;
  const shortfall = Math.max(0, requiredNestEgg - projectedBalance);

  return [
    {
      label: "Projected Balance at Retirement",
      value: formatMoney(projectedBalance, currency),
      highlight: true,
      color: "blue" as const,
    },
    {
      label: "Safe Monthly Income (4% rule)",
      value: formatMoney(safeMonthlyIncome, currency),
      color: "cyan" as const,
      description: "Sustainable monthly withdrawal at retirement",
    },
    {
      label: "Required Nest Egg",
      value: formatMoney(requiredNestEgg, currency),
      color: "purple" as const,
      description: "Amount needed for your desired income (25x rule)",
    },
    {
      label: years === 0 ? "No Time Remaining" : "Years Until Retirement",
      value: `${years} years`,
    },
    {
      label: shortfall > 0 ? "Savings Gap" : "Surplus",
      value: formatMoney(Math.abs(projectedBalance - requiredNestEgg), currency),
      color: shortfall > 0 ? ("purple" as const) : ("green" as const),
    },
    {
      label: "Total Contributions",
      value: formatMoney(currentSavings + monthlyContribution * numMonths, currency),
    },
  ];
}
