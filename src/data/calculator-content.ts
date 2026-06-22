interface ContentSection {
  title: string;
  body: string;
}

interface FAQItem {
  q: string;
  a: string;
}

interface CalculatorContent {
  explanation: ContentSection[];
  faqs: FAQItem[];
}

export const calculatorContent: Record<string, CalculatorContent> = {
  "compound-interest": {
    explanation: [
      {
        title: "What is Compound Interest?",
        body: "Compound interest is interest calculated on both the initial principal and the accumulated interest from previous periods. Unlike simple interest, compounding causes your money to grow exponentially — the longer you invest, the faster it grows. Albert Einstein reportedly called it the eighth wonder of the world.",
      },
      {
        title: "The Compound Interest Formula",
        body: "The formula is A = P(1 + r/n)^(nt), where A is the final amount, P is the principal, r is the annual interest rate (decimal), n is the compounding frequency per year, and t is time in years. For monthly contributions, an additional term is added: PMT × ((1 + r/n)^(nt) - 1) / (r/n).",
      },
      {
        title: "Why Compounding Frequency Matters",
        body: "The more frequently interest compounds, the more you earn. Daily compounding yields slightly more than monthly, which yields more than annual compounding. For most savings accounts and investments, monthly or daily compounding is standard. The difference is small on short timelines but becomes significant over decades.",
      },
    ],
    faqs: [
      {
        q: "What is a realistic annual return for investments?",
        a: "The S&P 500 has historically returned about 10% annually before inflation, or ~7% after adjusting for inflation. For conservative estimates, most financial planners use 6-7%. Higher-risk investments may yield more, but with greater volatility.",
      },
      {
        q: "How does compound interest differ from simple interest?",
        a: "Simple interest is calculated only on the principal (e.g., $1,000 at 5% = $50/year forever). Compound interest is calculated on the growing balance, so each period's interest earns interest in future periods. Over long periods, the difference is dramatic.",
      },
      {
        q: "What's the 'Rule of 72'?",
        a: "The Rule of 72 is a quick shortcut: divide 72 by your annual interest rate to estimate how many years it takes to double your money. At 7% annually, your money doubles roughly every 10.3 years (72 ÷ 7 ≈ 10.3).",
      },
    ],
  },
  "mortgage": {
    explanation: [
      {
        title: "How Mortgage Payments Are Calculated",
        body: "Your monthly mortgage payment is calculated using the loan amortization formula. It consists of principal repayment and interest. In the early years, most of your payment goes toward interest. Over time, the principal portion increases as the balance decreases.",
      },
      {
        title: "Fixed vs. Adjustable Rate Mortgages",
        body: "A fixed-rate mortgage maintains the same interest rate for the life of the loan, providing payment stability. An adjustable-rate mortgage (ARM) starts with a lower rate that adjusts periodically based on market indices. ARMs carry more risk but can save money if you plan to sell before the adjustment period.",
      },
      {
        title: "The Impact of Down Payment",
        body: "A larger down payment means a smaller loan, lower monthly payments, and less interest paid over time. Putting down 20% also eliminates the need for Private Mortgage Insurance (PMI), which typically costs 0.5-1% of the loan amount annually.",
      },
    ],
    faqs: [
      {
        q: "What percentage of my income should go toward mortgage?",
        a: "The traditional rule is the 28/36 rule: your mortgage payment should not exceed 28% of gross monthly income, and all debt payments should not exceed 36%. Many lenders allow up to 43-45% debt-to-income ratio for qualification.",
      },
      {
        q: "Should I get a 15-year or 30-year mortgage?",
        a: "A 15-year mortgage has higher monthly payments but significantly less total interest paid (often 50-60% less). A 30-year mortgage has lower payments and more flexibility. The right choice depends on your cash flow needs and financial goals.",
      },
      {
        q: "What is an amortization schedule?",
        a: "An amortization schedule is a table showing each payment broken down into principal and interest over the life of the loan. In early payments, interest makes up most of the payment. By the end, almost all of each payment goes toward principal.",
      },
    ],
  },
  "salary-after-tax": {
    explanation: [
      {
        title: "How Federal Income Tax Works",
        body: "The U.S. uses a progressive tax system with marginal tax brackets. Only the income within each bracket is taxed at that bracket's rate. For example, if you're in the 22% bracket, only your income above the lower threshold is taxed at 22% — not your entire income.",
      },
      {
        title: "FICA Taxes: Social Security and Medicare",
        body: "FICA taxes fund Social Security (6.2% up to the wage base) and Medicare (1.45% on all wages). Self-employed individuals pay both the employee and employer portions (15.3% combined). These are separate from income taxes and apply to earned income.",
      },
      {
        title: "Pre-Tax Deductions Reduce Your Tax Burden",
        body: "Contributions to 401(k), HSA, FSA, and traditional IRA accounts reduce your taxable income dollar-for-dollar. Maxing out these accounts can save thousands in taxes annually while building retirement wealth. The 401(k) 2024 limit is $23,000 ($30,500 if 50+).",
      },
    ],
    faqs: [
      {
        q: "What is the standard deduction for 2024?",
        a: "For 2024, the standard deduction is $14,600 for single filers, $29,200 for married filing jointly, and $21,900 for head of household. This amount is subtracted from your gross income before calculating federal income tax.",
      },
      {
        q: "What is the difference between marginal and effective tax rate?",
        a: "Your marginal tax rate is the rate applied to your last dollar of income (the highest bracket you're in). Your effective tax rate is your total tax divided by your total income — always lower than your marginal rate because lower brackets pay lower rates.",
      },
      {
        q: "Do I owe state taxes too?",
        a: "It depends on your state. States like Texas, Florida, Nevada, Washington, Wyoming, Alaska, and South Dakota have no state income tax. Other states range from under 3% to over 13% (California). Our calculator includes approximate state tax rates for major states.",
      },
    ],
  },
  "roi-calculator": {
    explanation: [
      {
        title: "What is ROI?",
        body: "Return on Investment (ROI) is a profitability metric that measures the efficiency of an investment. It's calculated as net profit divided by total cost, expressed as a percentage. A positive ROI means the investment generated more than it cost. A negative ROI means a loss.",
      },
      {
        title: "Annualized ROI: Comparing Investments Fairly",
        body: "Raw ROI doesn't account for how long an investment was held. A 50% ROI over 5 years is less impressive than 50% over 1 year. Annualized ROI normalizes returns to a per-year basis, allowing fair comparison between investments of different durations.",
      },
      {
        title: "ROI in Marketing and Business",
        body: "In marketing, ROI measures whether campaigns generate more revenue than they cost. A 200% marketing ROI means you earned $3 for every $1 spent (getting $1 back plus $2 profit). Industry benchmarks vary: email marketing averages 3600% ROI while PPC advertising typically ranges from 200-800%.",
      },
    ],
    faqs: [
      {
        q: "What is a good ROI?",
        a: "It depends on context. For stock market investments, beating the S&P 500 average (~10% annual return) is a common benchmark. For business investments, ROI above 15-20% is typically considered good. For marketing, 500%+ ROI is achievable with digital channels.",
      },
      {
        q: "What are the limitations of ROI as a metric?",
        a: "ROI doesn't account for the time value of money, risk, or opportunity cost. It also ignores qualitative factors like brand value or employee satisfaction. For complex investments, Net Present Value (NPV) or Internal Rate of Return (IRR) may be more appropriate.",
      },
      {
        q: "How is ROI different from profit margin?",
        a: "ROI measures return relative to cost (net profit / cost). Profit margin measures profitability relative to revenue (net profit / revenue). A business can have a high profit margin but low ROI if it requires massive capital investment, or low margin but high ROI on minimal investment.",
      },
    ],
  },
  "retirement-savings": {
    explanation: [
      {
        title: "The 4% Safe Withdrawal Rule",
        body: "The 4% rule, based on the Trinity Study, states that you can withdraw 4% of your portfolio annually in retirement without running out of money over a 30-year period. This means you need 25 times your annual expenses saved (1 ÷ 0.04 = 25). While not perfect, it's a widely-used retirement planning benchmark.",
      },
      {
        title: "Time Is Your Most Powerful Asset",
        body: "The earlier you start saving, the more compound interest works in your favor. Someone who saves $500/month from age 25 will have significantly more at 65 than someone who saves $1,000/month starting at 40 — despite investing more total dollars. Starting just 10 years earlier can double or triple your retirement balance.",
      },
      {
        title: "Tax-Advantaged Retirement Accounts",
        body: "Maximize tax-advantaged accounts before taxable investments. A 401(k) reduces your taxable income now; a Roth IRA grows tax-free. Combined contribution limits for 2024 are $23,000 for 401(k) and $7,000 for IRA. An employer match is free money — always contribute enough to get the full match.",
      },
    ],
    faqs: [
      {
        q: "How much should I have saved for retirement by age?",
        a: "Fidelity's benchmark: by 30, have 1x your salary saved; by 40, have 3x; by 50, have 6x; by 60, have 8x; by 67, have 10x. These are guidelines — your actual number depends on desired retirement lifestyle, Social Security benefits, and expected retirement age.",
      },
      {
        q: "Should I choose a traditional or Roth 401(k)?",
        a: "Traditional 401(k): contributions are pre-tax (saves money now, pay taxes in retirement). Roth 401(k): contributions are post-tax (pay taxes now, tax-free in retirement). If you expect to be in a higher tax bracket in retirement, Roth is generally better. If lower bracket, traditional wins.",
      },
      {
        q: "What if I'm behind on retirement savings?",
        a: "Don't panic — catch-up contributions are available for those 50+ ($30,500 for 401k, $8,000 for IRA in 2024). Focus on maximizing contributions, reducing expenses, and potentially working a few extra years. Even an extra 2-3 years of work and contributions can significantly improve your retirement picture.",
      },
    ],
  },
  "freelance-rate": {
    explanation: [
      {
        title: "Why Most Freelancers Underprice Themselves",
        body: "Many freelancers calculate their rate by dividing a desired salary by 2,080 hours (52 weeks × 40 hours). This is wrong. It ignores taxes (25-35%), business expenses, vacation time, sick days, unpaid admin work, and the reality that you'll never bill 40 hours every week. This calculator fixes that.",
      },
      {
        title: "The True Cost of Self-Employment",
        body: "As a freelancer, you pay both the employee and employer portions of FICA taxes (15.3% combined), plus federal and state income taxes. You also have no employer benefits: no 401(k) match, no health insurance, no paid sick days. These real costs should be factored into your rate.",
      },
      {
        title: "Market Research: Setting Competitive Rates",
        body: "Your calculated minimum rate is your floor — not your ceiling. Research what others in your field and location charge. Specialized skills, proven results, and strong portfolios justify premium rates. Many experienced freelancers charge 2-3x the calculated minimum and still win clients.",
      },
    ],
    faqs: [
      {
        q: "Should I charge hourly or project-based rates?",
        a: "Project rates are usually more profitable for experienced freelancers because clients don't see the clock — they see value. Hourly rates create a ceiling on earnings as you get more efficient. Use hourly rates when scope is unclear; use project rates when you have confidence in estimating scope.",
      },
      {
        q: "How do I raise my rates with existing clients?",
        a: "Give advance notice (30-60 days), frame it as a reflection of your growing expertise and market rates, and increase gradually (10-15%). Long-term clients often accept increases if you've been delivering value. New clients should always be quoted your current rate.",
      },
      {
        q: "What's a reasonable profit margin for freelancers?",
        a: "After accounting for taxes and expenses, aim for at least 20-30% net profit margin. If your revenue covers expenses and taxes but leaves nothing extra, you're essentially paying yourself a salary with extra risk. A healthy freelance business should be genuinely more profitable than equivalent employment.",
      },
    ],
  },
  "loan-payment": {
    explanation: [
      {
        title: "How Loan Amortization Works",
        body: "With an amortizing loan, each fixed monthly payment covers both interest and principal. Early payments are mostly interest; later payments are mostly principal. The total interest paid is highest when you have the largest balance outstanding — which is why paying off high-interest loans early saves the most money.",
      },
      {
        title: "APR vs. Interest Rate",
        body: "The interest rate is the basic cost of borrowing. The Annual Percentage Rate (APR) includes fees and other costs, making it the true cost of borrowing. Always compare APR — not just interest rate — when shopping for loans. Our calculator uses the stated interest rate; actual cost may be higher if fees are included.",
      },
      {
        title: "Strategies to Reduce Total Loan Cost",
        body: "Even small extra payments dramatically reduce total interest and loan duration. Paying an extra $50-100 per month on a 5-year auto loan can shave months off the loan and save hundreds in interest. Refinancing when rates drop is another effective strategy for long-term loans.",
      },
    ],
    faqs: [
      {
        q: "What is a good interest rate for a personal loan?",
        a: "Personal loan rates vary widely by credit score. Excellent credit (750+) can get rates as low as 6-8%. Good credit (700-750) typically sees 10-15%. Fair credit (650-700) often faces 15-25% rates. Rates above 30% should be avoided if possible — consider credit unions or credit-builder loans instead.",
      },
      {
        q: "Is it worth paying off a loan early?",
        a: "Mathematically, yes — if the loan rate exceeds what you'd earn investing. But check for prepayment penalties first. Also consider: an emergency fund should take priority over early loan payoff. Once you have 3-6 months of expenses saved, accelerating high-interest debt payoff makes sense.",
      },
      {
        q: "How does loan term affect total cost?",
        a: "Longer terms mean lower monthly payments but significantly more total interest. A $20,000 loan at 8% over 3 years costs ~$2,500 in interest. The same loan over 7 years costs ~$6,000 in interest. The monthly savings from a longer term rarely justify the extra thousands paid.",
      },
    ],
  },
  "ai-cost-estimator": {
    explanation: [
      {
        title: "How AI API Pricing Works",
        body: "Major AI providers charge per token — a token is roughly 4 characters or 0.75 words in English. Pricing is typically expressed per million tokens (or per 1K tokens on older plans). Most models have separate rates for input (prompt) and output (completion) tokens, with output usually costing 2-5x more.",
      },
      {
        title: "Input vs. Output Tokens",
        body: "Input tokens are the text you send to the model (your prompt, context, conversation history). Output tokens are what the model generates in response. In most applications, output tokens are 2-5x more expensive than input tokens. Reducing prompt length and limiting max response tokens are the two biggest levers for cost control.",
      },
      {
        title: "Choosing the Right Model for Your Use Case",
        body: "Smaller, cheaper models (GPT-4o Mini, Claude Haiku, Gemini Flash) handle the majority of use cases at 10-100x lower cost than flagship models. Use large models only when the task genuinely requires advanced reasoning. A hybrid approach — routing simple requests to small models and complex ones to large models — can reduce costs by 70-90%.",
      },
    ],
    faqs: [
      {
        q: "How many tokens is a typical conversation?",
        a: "A short user message (~50 words) is about 65 tokens. A typical chatbot response (~200 words) is about 270 tokens. A full page of text is roughly 600 tokens. Long context windows (system prompts, conversation history) can quickly add up — context management is critical for cost control.",
      },
      {
        q: "What is prompt caching and how does it save money?",
        a: "Prompt caching (available on OpenAI, Anthropic, and Google) allows repeated portions of your prompt to be cached and reused at a significantly reduced rate (50-90% discount on cached tokens). If you have a large system prompt or repeated context, caching can dramatically reduce costs.",
      },
      {
        q: "How do I reduce my AI API costs?",
        a: "Key strategies: (1) Use smaller models for simple tasks. (2) Implement prompt caching for repeated context. (3) Reduce max token limits. (4) Summarize conversation history instead of passing the full context. (5) Batch API calls when possible. (6) Monitor and set billing alerts. These combined can reduce costs by 50-90%.",
      },
    ],
  },
};
