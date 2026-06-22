import { CalculatorField } from "@/types";
import { formatMoney, getCalcCurrency, type CurrencyCode } from "@/lib/currency";

export const fields: CalculatorField[] = [
  {
    id: "desiredAnnualIncome",
    label: "Desired Annual Income",
    type: "number",
    placeholder: "100000",
    min: 0,
    defaultValue: 100000,
    prefix: "$",
    helpText: "What you want to earn after taxes and expenses",
  },
  {
    id: "annualExpenses",
    label: "Annual Business Expenses",
    type: "number",
    placeholder: "12000",
    min: 0,
    defaultValue: 12000,
    prefix: "$",
    helpText: "Software, equipment, office, etc.",
  },
  {
    id: "taxRate",
    label: "Estimated Tax Rate",
    type: "range",
    min: 10,
    max: 50,
    step: 1,
    defaultValue: 30,
    suffix: "%",
    helpText: "Self-employment + income tax combined",
  },
  {
    id: "vacationWeeks",
    label: "Vacation Weeks Per Year",
    type: "range",
    min: 0,
    max: 12,
    step: 1,
    defaultValue: 4,
    suffix: " wks",
  },
  {
    id: "billableHoursPerDay",
    label: "Billable Hours Per Day",
    type: "range",
    min: 2,
    max: 10,
    step: 0.5,
    defaultValue: 6,
    suffix: " hrs",
  },
  {
    id: "workDaysPerWeek",
    label: "Working Days Per Week",
    type: "range",
    min: 3,
    max: 7,
    step: 1,
    defaultValue: 5,
    suffix: " days",
  },
];

interface Inputs {
  desiredAnnualIncome: number;
  annualExpenses: number;
  taxRate: number;
  vacationWeeks: number;
  billableHoursPerDay: number;
  workDaysPerWeek: number;
  _currency?: CurrencyCode;
}

export function calculate(inputs: Inputs) {
  const { desiredAnnualIncome, annualExpenses, taxRate, vacationWeeks, billableHoursPerDay, workDaysPerWeek } = inputs;
  const currency = getCalcCurrency(inputs);

  const grossIncomeNeeded = desiredAnnualIncome / (1 - taxRate / 100);
  const revenueNeeded = grossIncomeNeeded + annualExpenses;

  const workingWeeks = 52 - vacationWeeks;
  const annualBillableHours = workingWeeks * workDaysPerWeek * billableHoursPerDay;
  const hourlyRate = revenueNeeded / annualBillableHours;
  const dailyRate = hourlyRate * billableHoursPerDay;
  const monthlyRevenue = revenueNeeded / 12;

  return [
    {
      label: "Minimum Hourly Rate",
      value: formatMoney(hourlyRate, currency),
      highlight: true,
      color: "blue" as const,
    },
    {
      label: "Daily Rate",
      value: formatMoney(dailyRate, currency),
      color: "cyan" as const,
    },
    {
      label: "Required Monthly Revenue",
      value: formatMoney(monthlyRevenue, currency),
      color: "purple" as const,
    },
    {
      label: "Annual Billable Hours",
      value: `${Math.round(annualBillableHours)} hrs`,
    },
    {
      label: "Gross Revenue Needed",
      value: formatMoney(revenueNeeded, currency),
      description: "Revenue needed before taxes and expenses",
    },
    {
      label: "Tax + Expense Buffer",
      value: formatMoney(revenueNeeded - desiredAnnualIncome, currency),
    },
  ];
}
