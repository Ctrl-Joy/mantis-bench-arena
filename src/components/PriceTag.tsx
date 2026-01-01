interface Props {
  cents: number;
  strikethrough?: boolean;
}

export function PriceTag({ cents, strikethrough = false }: Props) {
  const dollars = Math.floor(cents / 100);
  const rest = String(cents % 100).padStart(2, "0");
  const className = strikethrough ? "price price--old" : "price";
  return <span className={className}>${dollars}.{rest}</span>;
}
