const PRODUCTS_URL = "https://fakestoreapi.com/products";

export async function getProducts(signal) {
  const response = await fetch(PRODUCTS_URL, { signal });
  if (!response.ok) {
    throw new Error(`The catalog could not be loaded (HTTP ${response.status}).`);
  }

  const products = await response.json();
  if (!Array.isArray(products)) {
    throw new Error("The product catalog returned an unexpected response.");
  }

  return products;
}
