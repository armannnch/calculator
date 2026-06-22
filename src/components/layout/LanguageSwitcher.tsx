"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Globe } from "lucide-react";
import { locales, localeNames, localeFlags, type Locale } from "@/i18n/config";
import { useLocale } from "@/i18n/client";
import { cn } from "@/lib/utils";
import { useState } from "react";

function switchLocalePath(pathname: string, newLocale: Locale): string {
  const segments = pathname.split("/");
  if (segments.length > 1 && locales.includes(segments[1] as Locale)) {
    segments[1] = newLocale;
    return segments.join("/") || `/${newLocale}`;
  }
  return `/${newLocale}${pathname === "/" ? "" : pathname}`;
}

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all",
          "text-white/70 hover:text-white hover:bg-white/5 border border-white/8",
          open && "text-white bg-white/5"
        )}
        aria-label="Change language"
      >
        <Globe className="w-4 h-4" />
        <span className="hidden sm:inline">{localeFlags[locale]}</span>
        <span className="hidden lg:inline">{localeNames[locale]}</span>
        <ChevronDown
          className={cn("w-3.5 h-3.5 transition-transform", open && "rotate-180")}
        />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 top-full mt-2 w-44 glass-strong rounded-xl border border-white/10 p-1.5 shadow-2xl z-50"
            >
              {locales.map((loc) => (
                <Link
                  key={loc}
                  href={switchLocalePath(pathname, loc)}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all",
                    loc === locale
                      ? "text-blue-300 bg-blue-500/10"
                      : "text-white/70 hover:text-white hover:bg-white/5"
                  )}
                >
                  <span>{localeFlags[loc]}</span>
                  <span>{localeNames[loc]}</span>
                </Link>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
