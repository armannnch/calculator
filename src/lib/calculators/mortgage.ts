import { CalculatorField } from "@/types";
import { formatMoney, getCalcCurrency, type CurrencyCode } from "@/lib/currency";

export const fields: CalculatorField[] = [
  {
    id: "homePrice",
    label: "Home Price",
    type: "number",
    placeholder: "400000",
    min: 0,
    defaultValue: 400000,
    prefix: "$",
  },
  {
    id: "downPayment",
    label: "Down Payment",
    type: "number",
    placeholder: "80000",
    min: 0,
    defaultValue: 80000,
    prefix: "$",
    helpText: "Typically 20% of the home price",
  },
  {
    id: "interestRate",
    label: "Annual Interest Rate",
    type: "number",
    placeholder: "6.5",
    min: 0,
    max: 30,
    step: 0.05,
    defaultValue: 6.5,
    suffix: "%",
  },
  {
    id: "loanTerm",
    label: "Loan Term",
    type: "select",
    defaultValue: "30",
    options: [
      { value: "10", label: "10 years" },
      { value: "15", label: "15 years" },
      { value: "20", label: "20 years" },
      { value: "30", label: "30 years" },
    ],
  },
  {
    id: "propertyTax",
    label: "Annual Property Tax",
    type: "number",
    placeholder: "4800",
    min: 0,
    defaultValue: 4800,
    prefix: "$",
    helpText: "Estimated yearly property taxes",
  },
  {
    id: "insurance",
    label: "Annual Home Insurance",
    type: "number",
    placeholder: "1500",
    min: 0,
    defaultValue: 1500,
    prefix: "$",
  },
];

interface Inputs {
  homePrice: number;
  downPayment: number;
  interestRate: number;
  loanTerm: number;
  propertyTax: number;
  insurance: number;
  _currency?: CurrencyCode;
}

export function calculate(inputs: Inputs) {
  const { homePrice, downPayment, interestRate, loanTerm, propertyTax, insurance } = inputs;
  const currency = getCalcCurrency(inputs);
  const loanAmount = homePrice - downPayment;
  const monthlyRate = interestRate / 100 / 12;
  const numPayments = loanTerm * 12;

  let monthlyPrincipalInterest: number;
  if (monthlyRate === 0) {
    monthlyPrincipalInterest = loanAmount / numPayments;
  } else {
    monthlyPrincipalInterest =
      (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numPayments))) /
      (Math.pow(1 + monthlyRate, numPayments) - 1);
  }

  const monthlyTax = propertyTax / 12;
  const monthlyInsurance = insurance / 12;
  const totalMonthly = monthlyPrincipalInterest + monthlyTax + monthlyInsurance;

  const totalPayment = monthlyPrincipalInterest * numPayments;
  const totalInterest = totalPayment - loanAmount;
  const downPaymentPercent = ((downPayment / homePrice) * 100).toFixed(1);

  return [
    {
      label: "Monthly Payment (Total)",
      value: formatMoney(totalMonthly, currency),
      highlight: true,
      color: "blue" as const,
    },
    {
      label: "Principal & Interest",
      value: formatMoney(monthlyPrincipalInterest, currency),
      color: "cyan" as const,
    },
    {
      label: "Total Interest Paid",
      value: formatMoney(totalInterest, currency),
      color: "purple" as const,
      description: "Total interest over the life of the loan",
    },
    {
      label: "Loan Amount",
      value: formatMoney(loanAmount, currency),
    },
    {
      label: "Down Payment",
      value: `${formatMoney(downPayment, currency)} (${downPaymentPercent}%)`,
    },
    {
      label: "Total Cost of Home",
      value: formatMoney(downPayment + totalPayment, currency),
    },
  ];
}
