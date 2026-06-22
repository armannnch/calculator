import type { Locale } from "@/i18n/config";

export interface CalculatorTranslation {
  title: string;
  description: string;
  shortDescription: string;
  metaTitle: string;
  metaDescription: string;
  tags: string[];
}

export interface ContentSection {
  title: string;
  body: string;
}

export interface FAQItem {
  q: string;
  a: string;
}

export interface BlogTranslation {
  title: string;
  excerpt: string;
}

export interface Dictionary {
  meta: {
    siteTitle: string;
    siteDescription: string;
  };
  nav: {
    calculators: string;
    blog: string;
    viewAllCalculators: string;
    allCalculators: string;
    tryFree: string;
    home: string;
  };
  hero: {
    badge: string;
    badgeHighlight: string;
    badgeSuffix: string;
    title1: string;
    title2: string;
    title3: string;
    subtitle: string;
    exploreCalculators: string;
    readBlog: string;
    noSignup: string;
    instantResults: string;
    expertVerified: string;
    statCalculators: string;
    statCalculations: string;
    statAccuracy: string;
  };
  featured: {
    label: string;
    title: string;
    subtitle: string;
    viewAll: string;
  };
  categories: {
    label: string;
    title: string;
    subtitle: string;
    finance: { name: string; description: string };
    business: { name: string; description: string };
    productivity: { name: string; description: string };
    aiTools: { name: string; description: string };
    tools: string;
  };
  features: {
    label: string;
    title: string;
    subtitle: string;
    items: {
      instant: { title: string; description: string };
      privacy: { title: string; description: string };
      verified: { title: string; description: string };
      accuracy: { title: string; description: string };
      updated: { title: string; description: string };
      responsive: { title: string; description: string };
    };
  };
  socialProof: {
    label: string;
    title: string;
    reviews: string;
    testimonials: Array<{ name: string; role: string; text: string }>;
  };
  faq: {
    label: string;
    title: string;
    items: FAQItem[];
  };
  cta: {
    badge: string;
    title1: string;
    title2: string;
    subtitle: string;
    exploreAll: string;
    readGuides: string;
  };
  calculatorsPage: {
    label: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    all: string;
    trending: string;
    found: string;
    foundPlural: string;
    inCategory: string;
    noResults: string;
    noResultsHint: string;
    clearFilters: string;
    seoTitle: string;
    seoBody1: string;
    seoBody2: string;
    calculateNow: string;
    trendingBadge: string;
  };
  calculatorPage: {
    home: string;
    calculators: string;
    howItWorks: string;
    faq: string;
    relatedCalculators: string;
    backToAll: string;
    calculate: string;
    results: string;
    yourResults: string;
    advertisement: string;
    aboutCalculator: string;
  };
  blogPage: {
    label: string;
    title: string;
    subtitle: string;
    readMore: string;
    noPosts: string;
    backToBlog: string;
    moreArticles: string;
    tryCalculators: string;
  };
  footer: {
    tagline: string;
    builtWith: string;
    rights: string;
    calculators: string;
    resources: string;
    company: string;
    about: string;
    privacy: string;
    terms: string;
    contact: string;
    allCalculators: string;
    blog: string;
  };
  categories_labels: {
    Finance: string;
    Business: string;
    Productivity: string;
    "AI Tools": string;
  };
  blogCategories: {
    Finance: string;
    Career: string;
    Productivity: string;
  };
  notFound: {
    title: string;
    description: string;
    goHome: string;
    calculators: string;
  };
  currency: {
    label: string;
    USD: string;
    RUB: string;
    AMD: string;
  };
  calculators: Record<string, CalculatorTranslation>;
  calculatorContent: Record<
    string,
    { explanation: ContentSection[]; faqs: FAQItem[] }
  >;
  blog: Record<string, BlogTranslation>;
  calculatorFields: Record<string, Record<string, string>>;
  calculatorSelectOptions?: Record<string, Record<string, Record<string, string>>>;
}

export type { Locale };
