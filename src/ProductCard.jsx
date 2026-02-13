import React from "react";
import "./ProductCard.css";

function ProductCard({ name, price, category, inStock, image }) {
  return (
    <div className="product-card">
      <img src={image} alt={name} className="product-image" />
      <h2 className="product-name">{name}</h2>
      <p className="product-category">{category}</p>
      <p className="product-price">₹{price}</p>
      <p className={inStock ? "in-stock" : "out-stock"}>
        {inStock ? "In Stock" : "Out of Stock"}
      </p>
      <button disabled={!inStock}>
        {inStock ? "Add to Cart" : "Unavailable"}
      </button>
    </div>
  );
}

export default ProductCard;
