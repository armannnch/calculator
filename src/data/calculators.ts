import { Calculator } from "@/types";

export const calculators: Calculator[] = [
  {
    slug: "compound-interest",
    title: "Compound Interest Calculator",
    description:
      "Calculate how your investments grow over time with compound interest. See the power of compounding and plan your financial future with precision.",
    shortDescription: "See how your money grows with compound interest over time.",
    category: "Finance",
    icon: "TrendingUp",
    trending: true,
    featured: true,
    tags: ["investing", "savings", "compound interest", "wealth"],
    metaTitle: "Compound Interest Calculator – Free Online Tool | CalcHub",
    metaDescription:
      "Free compound interest calculator. Instantly see how your investments grow over time. Plan your savings with daily, monthly, or yearly compounding.",
    relatedCalculators: ["retirement-savings", "roi-calculator", "mortgage"],
  },
  {
    slug: "mortgage",
    title: "Mortgage Calculator",
    description:
      "Calculate your monthly mortgage payments, total interest paid, and amortization schedule. Make smarter home-buying decisions with our free mortgage tool.",
    shortDescription: "Calculate monthly payments and total mortgage costs.",
    category: "Finance",
    icon: "Home",
    trending: true,
    featured: true,
    tags: ["mortgage", "home loan", "real estate", "payment"],
    metaTitle: "Mortgage Calculator – Monthly Payment & Amortization | CalcHub",
    metaDescription:
      "Free mortgage calculator. Calculate monthly payments, interest, and view full amortization schedule. Make smarter home buying decisions.",
    relatedCalculators: ["loan-payment", "compound-interest", "salary-after-tax"],
  },
  {
    slug: "salary-after-tax",
    title: "Salary After Tax Calculator",
    description:
      "Calculate your take-home pay after federal and state taxes, Social Security, and Medicare deductions. Know exactly how much you'll bring home.",
    shortDescription: "Find out your real take-home pay after all deductions.",
    category: "Finance",
    icon: "DollarSign",
    trending: false,
    featured: true,
    tags: ["salary", "taxes", "take-home pay", "income", "paycheck"],
    metaTitle: "Salary After Tax Calculator – Take-Home Pay | CalcHub",
    metaDescription:
      "Free salary after tax calculator. Instantly see your net take-home pay after federal taxes, state taxes, and deductions.",
    relatedCalculators: ["freelance-rate", "roi-calculator", "retirement-savings"],
  },
  {
    slug: "roi-calculator",
    title: "ROI Calculator",
    description:
      "Calculate return on investment for any project, campaign, or business venture. Understand profitability and compare multiple investment options.",
    shortDescription: "Measure the return on any investment or business decision.",
    category: "Business",
    icon: "BarChart3",
    trending: true,
    featured: false,
    tags: ["ROI", "return on investment", "business", "profitability"],
    metaTitle: "ROI Calculator – Return on Investment Tool | CalcHub",
    metaDescription:
      "Free ROI calculator. Instantly calculate return on investment percentage for any project or business venture. Compare multiple investments.",
    relatedCalculators: ["compound-interest", "freelance-rate", "ai-cost-estimator"],
  },
  {
    slug: "retirement-savings",
    title: "Retirement Savings Calculator",
    description:
      "Plan your retirement with confidence. Calculate how much you need to save monthly to reach your retirement goal based on your target age and lifestyle.",
    shortDescription: "Plan how much to save for a comfortable retirement.",
    category: "Finance",
    icon: "PiggyBank",
    trending: false,
    featured: true,
    tags: ["retirement", "savings", "401k", "pension", "future"],
    metaTitle: "Retirement Savings Calculator – Plan Your Future | CalcHub",
    metaDescription:
      "Free retirement savings calculator. Find out how much you need to save monthly to retire comfortably. Plan for your future today.",
    relatedCalculators: ["compound-interest", "salary-after-tax", "roi-calculator"],
  },
  {
    slug: "freelance-rate",
    title: "Freelance Rate Calculator",
    description:
      "Calculate the perfect hourly or daily rate for your freelance business. Account for taxes, expenses, vacation days, and desired income.",
    shortDescription: "Find the right freelance rate to hit your income goals.",
    category: "Business",
    icon: "Briefcase",
    trending: true,
    featured: false,
    tags: ["freelance", "rate", "hourly rate", "self-employed", "consulting"],
    metaTitle: "Freelance Rate Calculator – Hourly & Daily Rate Tool | CalcHub",
    metaDescription:
      "Free freelance rate calculator. Set the perfect hourly or project rate for your freelance business accounting for taxes and expenses.",
    relatedCalculators: ["salary-after-tax", "roi-calculator", "ai-cost-estimator"],
  },
  {
    slug: "loan-payment",
    title: "Loan Payment Calculator",
    description:
      "Calculate monthly loan payments, total interest, and payoff timeline for any type of loan. Works for personal loans, auto loans, and more.",
    shortDescription: "Calculate monthly payments for any type of loan.",
    category: "Finance",
    icon: "CreditCard",
    trending: false,
    featured: false,
    tags: ["loan", "payment", "personal loan", "auto loan", "debt"],
    metaTitle: "Loan Payment Calculator – Monthly Payments & Interest | CalcHub",
    metaDescription:
      "Free loan payment calculator. Calculate exact monthly payments, total interest, and payoff date for any loan amount and interest rate.",
    relatedCalculators: ["mortgage", "compound-interest", "retirement-savings"],
  },
  {
    slug: "ai-cost-estimator",
    title: "AI Cost Estimator",
    description:
      "Estimate the cost of running AI workloads using OpenAI, Anthropic, or Google models. Calculate tokens, API costs, and monthly budgets for your AI projects.",
    shortDescription: "Estimate API costs for your AI-powered applications.",
    category: "AI Tools",
    icon: "Bot",
    trending: true,
    featured: true,
    tags: ["AI", "OpenAI", "API cost", "tokens", "LLM", "budget"],
    metaTitle: "AI API Cost Estimator – OpenAI, Claude & Gemini | CalcHub",
    metaDescription:
      "Free AI cost estimator. Calculate token usage and API costs for OpenAI GPT, Anthropic Claude, and Google Gemini. Budget your AI projects.",
    relatedCalculators: ["roi-calculator", "freelance-rate", "compound-interest"],
  },
];

export function getCalculatorBySlug(slug: string): Calculator | undefined {
  return calculators.find((c) => c.slug === slug);
}

export function getRelatedCalculators(slugs: string[]): Calculator[] {
  return slugs
    .map((slug) => getCalculatorBySlug(slug))
    .filter(Boolean) as Calculator[];
}

export function getCalculatorsByCategory(
  category: string
): Calculator[] {
  return calculators.filter((c) => c.category === category);
}

export function getFeaturedCalculators(): Calculator[] {
  return calculators.filter((c) => c.featured);
}

export function getTrendingCalculators(): Calculator[] {
  return calculators.filter((c) => c.trending);
}

export const categories = [
  { name: "Finance", icon: "DollarSign", count: calculators.filter((c) => c.category === "Finance").length },
  { name: "Business", icon: "BarChart3", count: calculators.filter((c) => c.category === "Business").length },
  { name: "Productivity", icon: "Zap", count: calculators.filter((c) => c.category === "Productivity").length },
  { name: "AI Tools", icon: "Bot", count: calculators.filter((c) => c.category === "AI Tools").length },
];
