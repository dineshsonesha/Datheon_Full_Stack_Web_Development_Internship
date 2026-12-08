import { useEffect, useMemo, useState } from "react";
import CartDrawer from "./components/CartDrawer.jsx";
import CheckoutModal from "./components/CheckoutModal.jsx";
import ProductCard from "./components/ProductCard.jsx";
import { getProducts } from "./services/productApi.js";
import hero_image from "./assets/image.png";
import {
  calculateCart,
  CART_STORAGE_KEY,
  loadCart,
} from "./utils/cart.js";

const FILTERS = ["All pieces", "Electronics", "Jewelry", "Clothing"];

function matchesCategory(product, category) {
  if (category === "All pieces") return true;
  if (category === "Electronics") return product.category === "electronics";
  if (category === "Jewelry") return product.category === "jewelery";
  return product.category.includes("clothing");
}

function formatProductCount(count) {
  return `${count} ${count === 1 ? "piece" : "pieces"}`;
}

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [catalogError, setCatalogError] = useState("");
  const [category, setCategory] = useState("All pieces");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState(loadCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    getProducts(controller.signal)
      .then((catalog) => {
        if (!controller.signal.aborted) setProducts(catalog);
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          setCatalogError(error.message || "We couldn’t load the catalog. Please try again.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Cart actions remain available if browser storage is disabled.
    }
  }, [cart]);

  const totals = useMemo(() => calculateCart(cart), [cart]);
  const visibleProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    return products.filter((product) => {
      const categoryMatch = matchesCategory(product, category);
      const searchMatch = !normalizedSearch
        || product.title.toLowerCase().includes(normalizedSearch)
        || product.description.toLowerCase().includes(normalizedSearch)
        || product.category.toLowerCase().includes(normalizedSearch);
      return categoryMatch && searchMatch;
    });
  }, [products, category, search]);

  function addToCart(product) {
    setCart((currentCart) => {
      const existing = currentCart.find((item) => item.product.id === product.id);
      if (existing) {
        return currentCart.map((item) => (
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ));
      }
      return [...currentCart, { product, quantity: 1 }];
    });
    setCartOpen(true);
  }

  function removeFromCart(productId) {
    setCart((currentCart) => currentCart.filter((item) => item.product.id !== productId));
  }

  function updateQuantity(productId, quantity) {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCart((currentCart) => currentCart.map((item) => (
      item.product.id === productId ? { ...item, quantity } : item
    )));
  }

  function placeSampleOrder() {
    const confirmation = `FM-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    setOrderNumber(confirmation);
    setCart([]);
  }

  function closeCheckout() {
    const completed = Boolean(orderNumber);
    setCheckoutOpen(false);
    setOrderNumber("");
    if (completed) setCartOpen(false);
  }

  return (
    <div className="storefront">
      <div className="announcement-bar">
        Complimentary shipping on orders over $75
        <span aria-hidden="true">✦</span>
        Thoughtful things, delivered.
      </div>

      <header className="site-header">
        <a className="store-brand" href="#top" aria-label="Forma home">
          <span className="brand-symbol" aria-hidden="true">f</span>
          <span>forma</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#shop">Shop all</a>
          <a href="#shop">Our point of view</a>
          <a href="#footer">About</a>
        </nav>
        <button
          className="cart-trigger"
          type="button"
          onClick={() => setCartOpen(true)}
          aria-label={`Open shopping bag with ${totals.itemCount} items`}
        >
          <span className="bag-icon" aria-hidden="true">♧</span>
          <span>Bag</span>
          <span className="cart-count">{totals.itemCount}</span>
        </button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">THE EVERYDAY EDIT · VOL. 04</p>
            <h1>Keep the things<br />that <em>mean something.</em></h1>
            <p>A considered collection of useful objects, lovely details, and little reasons to look twice.</p>
            <a className="hero-link" href="#shop">Discover the collection <span aria-hidden="true">↓</span></a>
          </div>
          <img
            className="hero-image"
            src={hero_image}
            alt="A still life of considered everyday objects"
            fetchPriority="high"
          />
        </section>

        <section className="shop-section" id="shop" aria-labelledby="shopHeading">
          <div className="shop-heading">
            <div>
              <p className="eyebrow">A FEW GOOD THINGS</p>
              <h2 id="shopHeading">The collection</h2>
              <p className="shop-subtitle">Objects for living, giving, and keeping close.</p>
            </div>
            <label className="catalog-search">
              <span aria-hidden="true">⌕</span>
              <span className="sr-only">Search the collection</span>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Find something..."
              />
            </label>
          </div>

          <div className="shop-toolbar">
            <div className="category-filters" aria-label="Filter by category">
              {FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  className={category === filter ? "filter-button is-selected" : "filter-button"}
                  onClick={() => setCategory(filter)}
                  aria-pressed={category === filter}
                >
                  {filter}
                </button>
              ))}
            </div>
            <span className="product-count">
              {loading ? "Finding the good things…" : formatProductCount(visibleProducts.length)}
            </span>
          </div>

          {catalogError && (
            <div className="catalog-error" role="alert">
              <p>{catalogError}</p>
              <button type="button" onClick={() => window.location.reload()}>Try again</button>
            </div>
          )}

          {loading ? (
            <div className="product-grid" aria-label="Loading products">
              {Array.from({ length: 8 }, (_, index) => (
                <div className="product-skeleton" key={index}>
                  <div />
                  <span />
                  <span />
                </div>
              ))}
            </div>
          ) : !catalogError && visibleProducts.length > 0 ? (
            <div className="product-grid">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} onAdd={addToCart} />
              ))}
            </div>
          ) : !catalogError ? (
            <div className="no-products">
              <span aria-hidden="true">⌕</span>
              <h3>No pieces found</h3>
              <p>Try another search or choose a different category.</p>
            </div>
          ) : null}
        </section>
      </main>

      <footer className="site-footer" id="footer">
        <a className="store-brand" href="#top"><span className="brand-symbol">f</span><span>forma</span></a>
        <p>Less, but considered. Made for the everyday.</p>
        <span>© {new Date().getFullYear()} FORMA STUDIO</span>
      </footer>

      <CartDrawer
        open={cartOpen}
        cart={cart}
        totals={totals}
        onClose={() => setCartOpen(false)}
        onQuantityChange={updateQuantity}
        onRemove={removeFromCart}
        onCheckout={() => {
          setOrderNumber("");
          setCheckoutOpen(true);
        }}
      />
      <CheckoutModal
        open={checkoutOpen}
        onClose={closeCheckout}
        onPlaceOrder={placeSampleOrder}
        orderNumber={orderNumber}
      />
    </div>
  );
}
