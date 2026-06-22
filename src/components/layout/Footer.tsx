import LocaleLink from "@/components/ui/LocaleLink";
import { Calculator, GitBranch, X, Globe, ArrowRight } from "lucide-react";
import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";

const calculatorSlugs = [
  { slug: "compound-interest" },
  { slug: "mortgage" },
  { slug: "salary-after-tax" },
  { slug: "roi-calculator" },
  { slug: "retirement-savings" },
  { slug: "freelance-rate" },
  { slug: "loan-payment" },
  { slug: "ai-cost-estimator" },
];

export default async function Footer({ locale }: { locale: Locale }) {
  const dict = await getDictionary(locale);

  const footerLinks = {
    [dict.footer.calculators]: calculatorSlugs.map(({ slug }) => ({
      id: slug,
      href: `/calculators/${slug}`,
      label: dict.calculators[slug]?.title ?? slug,
    })),
    [dict.footer.resources]: [
      { id: "blog", href: "/blog", label: dict.footer.blog },
      { id: "all-calculators", href: "/calculators", label: dict.footer.allCalculators },
    ],
    [dict.footer.company]: [
      { id: "about", href: "#", label: dict.footer.about },
      { id: "privacy", href: "#", label: dict.footer.privacy },
      { id: "terms", href: "#", label: dict.footer.terms },
      { id: "contact", href: "#", label: dict.footer.contact },
    ],
  };

  return (
    <footer className="relative border-t border-white/5 mt-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mb-12">
          <div className="lg:col-span-2 space-y-4">
            <LocaleLink href="/" className="flex items-center gap-2.5 group w-fit">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
                <Calculator className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg text-white tracking-tight">
                Calc<span className="gradient-text-blue">Hub</span>
              </span>
            </LocaleLink>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">{dict.footer.tagline}</p>
            <div className="flex items-center gap-3">
              <a
                href="https://twitter.com"
                className="w-8 h-8 glass rounded-lg flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all"
                aria-label="Twitter/X"
              >
                <X className="w-4 h-4" />
              </a>
              <a
                href="https://github.com"
                className="w-8 h-8 glass rounded-lg flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all"
                aria-label="GitHub"
              >
                <GitBranch className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                className="w-8 h-8 glass rounded-lg flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all"
                aria-label="LinkedIn"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white/80 font-semibold text-sm mb-4">{category}</h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.id}>
                    <LocaleLink
                      href={link.href}
                      className="text-white/40 hover:text-white/80 text-sm transition-colors flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all" />
                    </LocaleLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            © {new Date().getFullYear()} CalcHub. {dict.footer.rights}
          </p>
          <p className="text-white/20 text-xs">{dict.footer.builtWith}</p>
        </div>
      </div>
    </footer>
  );
}
