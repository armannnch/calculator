"use client";

import { useState, useEffect, useMemo } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Calculator, Menu, X, Zap, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import Button from "@/components/ui/Button";
import LocaleLink from "@/components/ui/LocaleLink";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";
import { useDictionary } from "@/i18n/client";
import { getLocalizedCalculators } from "@/lib/localized-data";

const calculatorSlugs = [
  "compound-interest",
  "mortgage",
  "salary-after-tax",
  "roi-calculator",
  "freelance-rate",
  "ai-cost-estimator",
];

export default function Navbar() {
  const dict = useDictionary();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const pathname = usePathname();

  const localizedCalculators = useMemo(
    () => getLocalizedCalculators(dict),
    [dict]
  );

  const calculatorLinks = calculatorSlugs.map((slug) => {
    const calc = localizedCalculators.find((c) => c.slug === slug);
    return { href: `/calculators/${slug}`, label: calc?.title ?? slug };
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "glass border-b border-white/8 shadow-2xl shadow-black/20"
            : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <LocaleLink href="/" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/50 transition-shadow">
                <Calculator className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg text-white tracking-tight">
                Calc<span className="gradient-text-blue">Hub</span>
              </span>
            </LocaleLink>

            <nav className="hidden md:flex items-center gap-1">
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className={cn(
                    "flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                    "text-white/70 hover:text-white hover:bg-white/5",
                    dropdownOpen && "text-white bg-white/5"
                  )}
                >
                  {dict.nav.calculators}
                  <ChevronDown
                    className={cn(
                      "w-3.5 h-3.5 transition-transform duration-200",
                      dropdownOpen && "rotate-180"
                    )}
                  />
                </button>

                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full mt-2 left-0 w-56 glass-strong rounded-2xl border border-white/10 p-2 shadow-2xl shadow-black/50"
                    >
                      {calculatorLinks.map((link) => (
                        <LocaleLink
                          key={link.href}
                          href={link.href}
                          className="block px-3 py-2 rounded-lg text-sm text-white/70 hover:text-white hover:bg-white/5 transition-all"
                        >
                          {link.label}
                        </LocaleLink>
                      ))}
                      <div className="border-t border-white/5 mt-2 pt-2">
                        <LocaleLink
                          href="/calculators"
                          className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-blue-400 hover:text-blue-300 hover:bg-blue-500/5 transition-all"
                        >
                          <Zap className="w-3.5 h-3.5" />
                          {dict.nav.viewAllCalculators}
                        </LocaleLink>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <LocaleLink
                href="/blog"
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                  pathname.includes("/blog")
                    ? "text-white bg-white/8"
                    : "text-white/70 hover:text-white hover:bg-white/5"
                )}
              >
                {dict.nav.blog}
              </LocaleLink>
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <LanguageSwitcher />
              <Button variant="primary" size="sm">
                <Zap className="w-3.5 h-3.5" />
                {dict.nav.tryFree}
              </Button>
            </div>

            <div className="flex md:hidden items-center gap-2">
              <LanguageSwitcher />
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/5 transition-all"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed top-16 left-0 right-0 z-40 glass-strong border-b border-white/10 overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
              <LocaleLink
                href="/calculators"
                className="block px-4 py-3 rounded-xl text-sm text-white/70 hover:text-white hover:bg-white/5 transition-all"
              >
                {dict.nav.allCalculators}
              </LocaleLink>
              {calculatorLinks.map((link) => (
                <LocaleLink
                  key={link.href}
                  href={link.href}
                  className="block px-4 py-2 pl-8 rounded-xl text-sm text-white/50 hover:text-white hover:bg-white/5 transition-all"
                >
                  {link.label}
                </LocaleLink>
              ))}
              <LocaleLink
                href="/blog"
                className="block px-4 py-3 rounded-xl text-sm text-white/70 hover:text-white hover:bg-white/5 transition-all"
              >
                {dict.nav.blog}
              </LocaleLink>
              <div className="pt-2 pb-1">
                <Button variant="primary" size="sm" fullWidth>
                  <Zap className="w-3.5 h-3.5" />
                  {dict.nav.tryFree}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {(dropdownOpen || mobileOpen) && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => {
            setDropdownOpen(false);
            setMobileOpen(false);
          }}
        />
      )}
    </>
  );
}
