"use client";

import LocaleLink from "@/components/ui/LocaleLink";
import { Calculator, ArrowLeft } from "lucide-react";
import { useDictionary } from "@/i18n/client";

export default function NotFound() {
  const dict = useDictionary();

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-8xl font-bold gradient-text mb-4">404</div>
        <h1 className="text-2xl font-bold text-white mb-3">{dict.notFound.title}</h1>
        <p className="text-white/50 mb-8">{dict.notFound.description}</p>
        <div className="flex items-center justify-center gap-3">
          <LocaleLink
            href="/"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/30 hover:bg-blue-500/30 transition-all text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            {dict.notFound.goHome}
          </LocaleLink>
          <LocaleLink
            href="/calculators"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl glass border border-white/10 text-white/70 hover:text-white hover:border-white/20 transition-all text-sm font-medium"
          >
            <Calculator className="w-4 h-4" />
            {dict.notFound.calculators}
          </LocaleLink>
        </div>
      </div>
    </div>
  );
}
