
import React, { useContext } from "react";
import { GlobalContext } from "../context/GlobalState";
import "../style/style.css";

export default function ProductCard({ product }) {
  const { addToCart, buyNow } = useContext(GlobalContext);

  return (
    <div className={`product-card ${product.category}`}>
      <img src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
      <p>${product.price}</p>
      <div className="button-group">
        <button className="buy-now" onClick={() => buyNow(product)}>
          Buy Now
        </button>
        <button className="add-to-cart" onClick={() => addToCart(product)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}
