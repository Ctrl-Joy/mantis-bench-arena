import { formatMoney } from "../lib/money";

interface Props {
  cents: number;
  currency?: string;
  strikethrough?: boolean;
}

export function PriceTag({ cents, currency = "USD", strikethrough = false }: Props) {
  const className = strikethrough ? "price price--old" : "price";
  return <span className={className}>{formatMoney(cents, currency)}</span>;
}
