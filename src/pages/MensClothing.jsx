import React from "react";
import ProductCard from "../components/ProductCard";
import "../style/style.css";

import m1 from "../assets/mens/m1.png";
import m2 from "../assets/mens/m2.png";
import m3 from "../assets/mens/m3.png";
import m4 from "../assets/mens/m4.png";
import m5 from "../assets/mens/m5.png";
import m6 from "../assets/mens/m6.png";
import m7 from "../assets/mens/m7.png";


export default function MensClothing() {
  const products = [
    { id: 1, title: "Mens T-Shirt", price: 1200, image: m1 },
    { id: 2, title: "Mens Shoes", price: 2500, image: m2 },
    { id: 3, title: "Mens Jacket", price: 3500, image: m3 },
    { id: 4, title: "Mens Jeans", price: 2800, image: m4 },
    { id: 5, title: "Mens Hoodie", price: 3200, image: m5 },
    { id: 6, title: "Mens Shorts", price: 1800, image: m6 },
    { id: 7, title: "Mens Sneakers", price: 2700, image: m7 },

  ];

  return (
    <div className="product-grid">
      {products.map((p) => (
      <ProductCard key={p.id} product={p} className="men" />

      ))}
    </div>
  );
}
