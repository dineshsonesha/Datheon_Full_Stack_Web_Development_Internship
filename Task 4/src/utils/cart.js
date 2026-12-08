export const CART_STORAGE_KEY = "forma.cart.v1";
export const TAX_RATE = 0.0825;
export const SHIPPING_FEE = 5.95;
export const FREE_SHIPPING_THRESHOLD = 75;

export function loadCart() {
  try {
    const savedCart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
    if (!Array.isArray(savedCart)) return [];

    return savedCart.filter((item) => (
      item?.product?.id && Number.isFinite(item.product.price) && item.quantity > 0
    ));
  } catch {
    return [];
  }
}

export function calculateCart(cart) {
  const subtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD
    ? 0
    : SHIPPING_FEE;
  const tax = subtotal * TAX_RATE;

  return {
    subtotal,
    shipping,
    tax,
    total: subtotal + shipping + tax,
    itemCount: cart.reduce((count, item) => count + item.quantity, 0),
  };
}

export function formatPrice(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}
