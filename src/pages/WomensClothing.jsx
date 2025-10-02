import React from "react";
import ProductCard from "../components/ProductCard";
import "../style/style.css";

import w1 from "../assets/womens/w1.png";
import w2 from "../assets/womens/w2.png";
import w3 from "../assets/womens/w3.png";
import w4 from "../assets/womens/w4.png";
import w5 from "../assets/womens/w5.png";
import w6 from "../assets/womens/w6.png";

export default function WomensClothing() {
  const products = [
    { id: 1, title: "Dress", price: 1800, image: w1 },
    { id: 2, title: "Skirt", price: 900, image: w2 },
    { id: 3, title: " frock", price: 2200, image: w3 },
    { id: 4, title: "modern top", price: 2200, image: w4 },
    { id: 5, title: "topset", price: 2200, image: w5 },
    { id: 6, title: "modern bottom", price: 2200, image: w6 },
  ];

  return (
    <div className="product-grid">
      {products.map((p) => (
       <ProductCard key={p.id} product={p} className="women" />

      ))}
    </div>
  );
}
