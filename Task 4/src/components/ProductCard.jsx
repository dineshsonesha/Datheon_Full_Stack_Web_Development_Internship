import { formatPrice } from "../utils/cart.js";
import ProductImage from "./ProductImage.jsx";

export default function ProductCard({ product, onAdd }) {
  const rating = product.rating?.rate ?? 0;
  const badge = rating >= 4.5 ? "Customer favorite" : product.rating?.count > 300 ? "Popular" : "";
  const category = product.category === "jewelery"
    ? "Jewelry"
    : product.category.replace("'s ", " ");

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        {badge && <span className="product-badge">{badge}</span>}
        <ProductImage className="product-image" src={product.image} alt={product.title} />
        <button
          className="quick-add"
          type="button"
          onClick={() => onAdd(product)}
          aria-label={`Add ${product.title} to cart`}
        >
          <span aria-hidden="true">+</span> Add to Cart
        </button>
      </div>
      <div className="product-info">
        <span className="product-category">{category}</span>
        <h3>{product.title}</h3>
        <div className="product-bottom">
          <strong>{formatPrice(product.price)}</strong>
          <span className="rating" aria-label={`${rating} out of 5 stars`}>
            <span aria-hidden="true">★</span> {rating.toFixed(1)}
            <small>({product.rating?.count ?? 0})</small>
          </span>
        </div>
      </div>
    </article>
  );
}
