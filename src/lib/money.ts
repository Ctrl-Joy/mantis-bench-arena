const MINOR_UNITS: Record<string, number> = { USD: 2, EUR: 2, GBP: 2, JPY: 0 };
const formatters = new Map<string, Intl.NumberFormat>();

function formatterFor(currency: string, locale: string): Intl.NumberFormat {
  const key = `${locale}|${currency}`;
  let fmt = formatters.get(key);
  if (!fmt) {
    fmt = new Intl.NumberFormat(locale, { style: "currency", currency });
    formatters.set(key, fmt);
  }
  return fmt;
}

/**
 * Format an integer amount of minor units (cents) for display.
 * Arithmetic must stay in integer minor units; this is only for presentation.
 */
export function formatMoney(minor: number, currency: string, locale = "en-US"): string {
  if (!Number.isSafeInteger(minor)) {
    throw new RangeError(`amount must be an integer number of minor units, got ${minor}`);
  }
  const digits = MINOR_UNITS[currency];
  if (digits === undefined) {
    throw new RangeError(`unsupported currency ${currency}`);
  }
  return formatterFor(currency, locale).format(minor / 10 ** digits);
}
