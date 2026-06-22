import { CalculatorField } from "@/types";
import { formatMoney, getCalcCurrency, type CurrencyCode } from "@/lib/currency";

export const fields: CalculatorField[] = [
  {
    id: "grossSalary",
    label: "Gross Annual Salary",
    type: "number",
    placeholder: "75000",
    min: 0,
    defaultValue: 75000,
    prefix: "$",
  },
  {
    id: "filingStatus",
    label: "Filing Status",
    type: "select",
    defaultValue: "single",
    options: [
      { value: "single", label: "Single" },
      { value: "married", label: "Married Filing Jointly" },
      { value: "head", label: "Head of Household" },
    ],
  },
  {
    id: "state",
    label: "State",
    type: "select",
    defaultValue: "0",
    options: [
      { value: "0", label: "No State Tax (FL, TX, etc.)" },
      { value: "3.07", label: "Pennsylvania (3.07%)" },
      { value: "4.25", label: "Michigan (4.25%)" },
      { value: "5", label: "Massachusetts (5%)" },
      { value: "5.75", label: "Georgia (5.75%)" },
      { value: "6.6", label: "Arizona (6.6%)" },
      { value: "9.3", label: "California (9.3%)" },
      { value: "10.75", label: "New Jersey (10.75%)" },
    ],
    helpText: "Approximate state income tax rate",
  },
];

interface Inputs {
  grossSalary: number;
  filingStatus: string;
  state: number;
  _currency?: CurrencyCode;
}

function calculateFederalTax(taxableIncome: number, status: string): number {
  const brackets = {
    single: [
      { min: 0, max: 11000, rate: 0.1 },
      { min: 11000, max: 44725, rate: 0.12 },
      { min: 44725, max: 95375, rate: 0.22 },
      { min: 95375, max: 182050, rate: 0.24 },
      { min: 182050, max: 231250, rate: 0.32 },
      { min: 231250, max: 578125, rate: 0.35 },
      { min: 578125, max: Infinity, rate: 0.37 },
    ],
    married: [
      { min: 0, max: 22000, rate: 0.1 },
      { min: 22000, max: 89450, rate: 0.12 },
      { min: 89450, max: 190750, rate: 0.22 },
      { min: 190750, max: 364200, rate: 0.24 },
      { min: 364200, max: 462500, rate: 0.32 },
      { min: 462500, max: 693750, rate: 0.35 },
      { min: 693750, max: Infinity, rate: 0.37 },
    ],
    head: [
      { min: 0, max: 15700, rate: 0.1 },
      { min: 15700, max: 59850, rate: 0.12 },
      { min: 59850, max: 95350, rate: 0.22 },
      { min: 95350, max: 182150, rate: 0.24 },
      { min: 182150, max: 231250, rate: 0.32 },
      { min: 231250, max: 578100, rate: 0.35 },
      { min: 578100, max: Infinity, rate: 0.37 },
    ],
  };

  const applicableBrackets = brackets[status as keyof typeof brackets] ?? brackets.single;
  let tax = 0;
  for (const bracket of applicableBrackets) {
    if (taxableIncome <= bracket.min) break;
    const taxable = Math.min(taxableIncome, bracket.max) - bracket.min;
    tax += taxable * bracket.rate;
  }
  return tax;
}

export function calculate(inputs: Inputs) {
  const { grossSalary, filingStatus, state } = inputs;
  const currency = getCalcCurrency(inputs);

  const standardDeduction = filingStatus === "married" ? 27700 : filingStatus === "head" ? 20800 : 13850;
  const taxableIncome = Math.max(0, grossSalary  - standardDeduction);

  const federalTax = calculateFederalTax(taxableIncome, filingStatus);
  const socialSecurity = Math.min(grossSalary * 0.062, 160200 * 0.062);
  const medicare = grossSalary * 0.0145;
  const stateTax = (grossSalary) * (state / 100);

  const totalTax = federalTax + socialSecurity + medicare + stateTax;
  const netAnnual = grossSalary - totalTax;
  const netMonthly = netAnnual / 12;
  const effectiveTaxRate = (totalTax / grossSalary) * 100;

  return [
    {
      label: "Monthly Take-Home Pay",
      value: formatMoney(netMonthly, currency),
      highlight: true,
      color: "blue" as const,
    },
    {
      label: "Annual Take-Home Pay",
      value: formatMoney(netAnnual, currency),
      color: "cyan" as const,
    },
    {
      label: "Federal Income Tax",
      value: formatMoney(federalTax, currency),
      color: "purple" as const,
    },
    {
      label: "Social Security + Medicare",
      value: formatMoney(socialSecurity + medicare, currency),
    },
    {
      label: "State Income Tax",
      value: formatMoney(stateTax, currency),
    },
    {
      label: "Effective Tax Rate",
      value: `${effectiveTaxRate.toFixed(1)}%`,
      description: "Total taxes as percentage of gross salary",
    },
  ];
}
