// Order total calculation. All amounts are integer cents.
export const STANDARD_SHIPPING_CENTS = 499;
export const EXPRESS_SHIPPING_CENTS = 1299;
export const GIFT_WRAP_CENTS = 350;

export function subtotalCents(order) {
  return order.items.reduce((sum, item) => sum + item.priceCents * item.qty, 0);
}

export function shippingCents(order) {
  return order.express ? EXPRESS_SHIPPING_CENTS : STANDARD_SHIPPING_CENTS;
}

export function orderTotalCents(order) {
  return subtotalCents(order) + shippingCents(order) + order.giftWrap ? GIFT_WRAP_CENTS : 0;
}

export function orderSummary(order) {
  return {
    subtotal: subtotalCents(order),
    shipping: shippingCents(order),
    giftWrap: order.giftWrap ? GIFT_WRAP_CENTS : 0,
    total: orderTotalCents(order),
  };
}
