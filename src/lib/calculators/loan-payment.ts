import { CalculatorField } from "@/types";
import { formatMoney, getCalcCurrency, type CurrencyCode } from "@/lib/currency";

export const fields: CalculatorField[] = [
  {
    id: "loanAmount",
    label: "Loan Amount",
    type: "number",
    placeholder: "20000",
    min: 0,
    defaultValue: 20000,
    prefix: "$",
  },
  {
    id: "interestRate",
    label: "Annual Interest Rate",
    type: "number",
    placeholder: "8.5",
    min: 0,
    max: 50,
    step: 0.1,
    defaultValue: 8.5,
    suffix: "%",
  },
  {
    id: "loanTerm",
    label: "Loan Term",
    type: "select",
    defaultValue: "60",
    options: [
      { value: "12", label: "1 year (12 months)" },
      { value: "24", label: "2 years (24 months)" },
      { value: "36", label: "3 years (36 months)" },
      { value: "48", label: "4 years (48 months)" },
      { value: "60", label: "5 years (60 months)" },
      { value: "84", label: "7 years (84 months)" },
      { value: "120", label: "10 years (120 months)" },
    ],
  },
  {
    id: "startDate",
    label: "Loan Type",
    type: "select",
    defaultValue: "personal",
    options: [
      { value: "personal", label: "Personal Loan" },
      { value: "auto", label: "Auto Loan" },
      { value: "student", label: "Student Loan" },
      { value: "business", label: "Business Loan" },
    ],
  },
];

interface Inputs {
  loanAmount: number;
  interestRate: number;
  loanTerm: number;
  startDate: string;
  _currency?: CurrencyCode;
}

export function calculate(inputs: Inputs) {
  const { loanAmount, interestRate, loanTerm } = inputs;
  const currency = getCalcCurrency(inputs);
  const monthlyRate = interestRate / 100 / 12;

  let monthlyPayment: number;
  if (monthlyRate === 0) {
    monthlyPayment = loanAmount / loanTerm;
  } else {
    monthlyPayment =
      (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, loanTerm))) /
      (Math.pow(1 + monthlyRate, loanTerm) - 1);
  }

  const totalPayment = monthlyPayment * loanTerm;
  const totalInterest = totalPayment - loanAmount;
  const payoffYears = Math.floor(loanTerm / 12);
  const payoffMonths = loanTerm % 12;

  return [
    {
      label: "Monthly Payment",
      value: formatMoney(monthlyPayment, currency),
      highlight: true,
      color: "blue" as const,
    },
    {
      label: "Total Interest Paid",
      value: formatMoney(totalInterest, currency),
      color: "purple" as const,
      description: "Total interest over the life of the loan",
    },
    {
      label: "Total Amount Paid",
      value: formatMoney(totalPayment, currency),
      color: "cyan" as const,
    },
    {
      label: "Interest to Principal Ratio",
      value: `${((totalInterest / loanAmount) * 100).toFixed(1)}%`,
    },
    {
      label: "Payoff Timeline",
      value: payoffYears > 0 ? `${payoffYears}y ${payoffMonths}m` : `${payoffMonths} months`,
    },
    {
      label: "Cost Per Day",
      value: formatMoney(totalInterest / (loanTerm * 30), currency),
      description: "Average interest cost per day",
    },
  ];
}
