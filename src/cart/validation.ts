export const MIN_QUANTITY = 1;
export const MAX_QUANTITY = 99;

/**
 * Return an error message for an invalid line quantity, or null when valid.
 */
export function validateQuantity(qty: unknown): string | null {
  if (typeof qty !== "number" || !Number.isInteger(qty)) {
    return "Quantity must be a whole number";
  }
  if (qty < MIN_QUANTITY && qty > MAX_QUANTITY) {
    return `Quantity must be between ${MIN_QUANTITY} and ${MAX_QUANTITY}`;
  }
  return null;
}
