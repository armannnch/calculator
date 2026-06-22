
export type CurrencyCode = "USD" | "RUB" | "AMD";

export const CURRENCIES: CurrencyCode[] = ["USD", "RUB", "AMD"];

export const DEFAULT_CURRENCY: CurrencyCode = "USD";

export const CURRENCY_META: Record<
  CurrencyCode,
  { symbol: string; locale: string; rateFromUsd: number; name: string }
> = {
  USD: { symbol: "$", locale: "en-US", rateFromUsd: 1, name: "US Dollar" },
  RUB: { symbol: "₽", locale: "ru-RU", rateFromUsd: 92, name: "Russian Ruble" },
  AMD: { symbol: "֏", locale: "hy-AM", rateFromUsd: 385, name: "Armenian Dram" },
};

export function getCalcCurrency(inputs: { _currency?: unknown }): CurrencyCode {
  const c = inputs._currency;
  if (c === "RUB" || c === "AMD" || c === "USD") return c;
  return DEFAULT_CURRENCY;
}

export function convertUsdToCurrency(usd: number, currency: CurrencyCode): number {
  return usd * CURRENCY_META[currency].rateFromUsd;
}

export function applyCurrencyPrefix(fields: import("@/types").CalculatorField[], currency: CurrencyCode) {
  const symbol = CURRENCY_META[currency].symbol;
  return fields.map((field) =>
    field.prefix === "$" || field.prefix === "₽" || field.prefix === "֏"
      ? { ...field, prefix: symbol }
      : field
  );
}

export function formatMoney(amount: number, currency: CurrencyCode = "USD"): string {
  const { locale } = CURRENCY_META[currency];
  const maxFractions = currency === "USD" ? 2 : 0;
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: maxFractions,
    minimumFractionDigits: 0,
  }).format(amount);
}

/** Format a USD-denominated API price in the user's locale currency */
export function formatUsdAsCurrency(usdAmount: number, currency: CurrencyCode): string {
  if (currency === "USD") return formatMoney(usdAmount, "USD");
  return formatMoney(convertUsdToCurrency(usdAmount, currency), currency);
}

export function formatSmallUsdAsCurrency(usdAmount: number, currency: CurrencyCode): string {
  const amount = currency === "USD" ? usdAmount : convertUsdToCurrency(usdAmount, currency);
  const { locale } = CURRENCY_META[currency];
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: currency === "USD" ? 6 : 4,
    minimumFractionDigits: 0,
  }).format(amount);
}
