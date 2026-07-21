"use client";

import { Heart, ShoppingBag } from "lucide-react";
import { formatPrice } from "../data/products";

export default function ProductCard({ product, addToCart, toggleWishlist, wishlist, openProduct }) {
  const liked = wishlist.includes(product.id);
  return (
    <article className="product-card">
      <button className="product-image-wrap" onClick={() => openProduct(product)} aria-label={`View ${product.name}`}>
        <img src={product.image} alt={product.name} style={{ objectPosition: product.imagePosition }} />
        <span className="product-badge">{product.badge}</span>
      </button>
      <button className={`wish-button ${liked ? "liked" : ""}`} onClick={() => toggleWishlist(product.id)} aria-label="Toggle wishlist">
        <Heart size={16} fill={liked ? "currentColor" : "none"} />
      </button>
      <div className="product-info">
        <button className="product-name" onClick={() => openProduct(product)}>{product.name}</button>
        <p>{product.subtitle}</p>
        <div className="rating"><span>★★★★★</span> <small>({product.reviews})</small></div>
        <div className="price-row"><b>{formatPrice(product.price)}</b><del>{formatPrice(product.oldPrice)}</del></div>
        <button className="add-button" onClick={() => addToCart(product)}><ShoppingBag size={16} /> Add to Cart</button>
      </div>
    </article>
  );
}
