import React from "react";
import { Link } from "react-router-dom"; 
import FlashSale from "../components/FlashSale";
import "../style/style.css";

export default function Home() {
  return (
    <div className="home-page">
      <FlashSale />

      <section className="categories">
        <h2>Categories</h2>
        <div className="category-grid">
          <Link to="/mens-clothing" className="category-box men-box">
            <h3>Mens Clothing</h3>
          </Link>
          <Link to="/womens-clothing" className="category-box women-box">
            <h3>Womens Clothing</h3>
          </Link>
        </div>
      </section>
    </div>
  );
}
