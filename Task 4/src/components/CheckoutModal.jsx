export default function CheckoutModal({ open, onClose, onPlaceOrder, orderNumber }) {
  if (!open) return null;

  function handleSubmit(event) {
    event.preventDefault();
    onPlaceOrder();
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="checkout-modal" role="dialog" aria-modal="true" aria-labelledby="checkoutTitle">
        {orderNumber ? (
          <div className="order-success">
            <span className="success-mark" aria-hidden="true">✓</span>
            <p className="modal-eyebrow">ORDER CONFIRMED</p>
            <h2 id="checkoutTitle">Thank you.</h2>
            <p>Your sample order <strong>{orderNumber}</strong> is in. This checkout is a demo; no payment was processed.</p>
            <button type="button" className="checkout-button" onClick={onClose}>Back to the shop</button>
          </div>
        ) : (
          <>
            <div className="modal-heading">
              <div>
                <p className="modal-eyebrow">ALMOST YOURS</p>
                <h2 id="checkoutTitle">A few details.</h2>
              </div>
              <button type="button" className="close-drawer" onClick={onClose} aria-label="Close checkout">×</button>
            </div>
            <p className="modal-copy">Enter your details to complete this sample order.</p>
            <form className="checkout-form" onSubmit={handleSubmit}>
              <label>Full name<input name="name" autoComplete="name" required /></label>
              <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
              <label>Shipping address<input name="address" autoComplete="street-address" required /></label>
              <button className="checkout-button" type="submit">Place sample order</button>
            </form>
          </>
        )}
      </section>
    </div>
  );
}
