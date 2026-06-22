interface CalculatorJsonLdProps {
  name: string;
  description: string;
  url: string;
}

export function CalculatorJsonLd({ name, description, url }: CalculatorJsonLdProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    description,
    url,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface ArticleJsonLdProps {
  title: string;
  description: string;
  url: string;
  publishedAt: string;
}

export function ArticleJsonLd({ title, description, url, publishedAt }: ArticleJsonLdProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url,
    datePublished: publishedAt,
    publisher: {
      "@type": "Organization",
      name: "CalcHub",
      url: "https://calchub.io",
    },
    author: {
      "@type": "Organization",
      name: "CalcHub",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function WebsiteJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "CalcHub",
    url: "https://calchub.io",
    description: "Free, smart calculators for finance, business, and productivity.",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://calchub.io/calculators?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
