import { formatPrice } from "../utils/cart.js";
import ProductImage from "./ProductImage.jsx";

function CartLine({ item, onQuantityChange, onRemove }) {
  return (
    <article className="cart-line">
      <div className="cart-product-image">
        <ProductImage src={item.product.image} alt={item.product.title} />
      </div>
      <div className="cart-product-details">
        <div className="cart-product-top">
          <h3>{item.product.title}</h3>
          <button
            type="button"
            className="remove-item"
            onClick={() => onRemove(item.product.id)}
            aria-label={`Remove ${item.product.title} from cart`}
          >
            ×
          </button>
        </div>
        <span className="cart-product-price">{formatPrice(item.product.price)}</span>
        <div className="quantity-control" aria-label={`Quantity for ${item.product.title}`}>
          <button
            type="button"
            onClick={() => onQuantityChange(item.product.id, item.quantity - 1)}
            aria-label="Decrease quantity"
          >−</button>
          <span>{item.quantity}</span>
          <button
            type="button"
            onClick={() => onQuantityChange(item.product.id, item.quantity + 1)}
            aria-label="Increase quantity"
          >+</button>
        </div>
      </div>
      <strong className="cart-line-total">
        {formatPrice(item.product.price * item.quantity)}
      </strong>
    </article>
  );
}

export default function CartDrawer({
  open,
  cart,
  totals,
  onClose,
  onQuantityChange,
  onRemove,
  onCheckout,
}) {
  return (
    <>
      <button
        type="button"
        className={`drawer-backdrop ${open ? "is-open" : ""}`}
        onClick={onClose}
        aria-label="Close shopping cart"
        tabIndex={open ? 0 : -1}
      />
      <aside
        className={`cart-drawer ${open ? "is-open" : ""}`}
        aria-hidden={!open}
        inert={!open}
        aria-label="Shopping cart"
      >
        <div className="drawer-header">
          <div>
            <p className="drawer-eyebrow">YOUR SELECTION</p>
            <h2>Your bag <span>({totals.itemCount})</span></h2>
          </div>
          <button type="button" className="close-drawer" onClick={onClose} aria-label="Close cart">×</button>
        </div>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <span aria-hidden="true">◇</span>
            <h3>Your bag is taking a break.</h3>
            <p>Find something you love and add it here.</p>
            <button type="button" className="continue-shopping" onClick={onClose}>Continue shopping</button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item) => (
                <CartLine
                  key={item.product.id}
                  item={item}
                  onQuantityChange={onQuantityChange}
                  onRemove={onRemove}
                />
              ))}
            </div>

            <div className="shipping-note">
              {totals.subtotal >= 75
                ? "You’ve unlocked complimentary shipping."
                : `You’re ${formatPrice(75 - totals.subtotal)} away from complimentary shipping.`}
            </div>

            <div className="cart-summary">
              <div><span>Subtotal</span><strong>{formatPrice(totals.subtotal)}</strong></div>
              <div><span>Shipping</span><strong>{totals.shipping === 0 ? "Complimentary" : formatPrice(totals.shipping)}</strong></div>
              <div><span>Estimated tax <small>(8.25%)</small></span><strong>{formatPrice(totals.tax)}</strong></div>
              <div className="summary-total"><span>Total</span><strong>{formatPrice(totals.total)}</strong></div>
              <button type="button" className="checkout-button" onClick={onCheckout}>
                Continue to checkout <span aria-hidden="true">→</span>
              </button>
              <p className="checkout-note">Taxes calculated on your order subtotal.</p>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
