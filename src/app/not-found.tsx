import Link from "next/link";
import { ArrowLeft, Calculator } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[#0a0a0f] text-[#f0f0ff]">
      <div className="text-center max-w-md">
        <div className="text-8xl font-bold mb-4">404</div>
        <h1 className="text-2xl font-bold mb-3">Page not found</h1>
        <p className="text-white/50 mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link
            href="/en"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/30 text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Go Home
          </Link>
          <Link
            href="/en/calculators"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/10 text-white/70 text-sm font-medium"
          >
            <Calculator className="w-4 h-4" />
            Calculators
          </Link>
        </div>
      </div>
    </div>
  );
}
