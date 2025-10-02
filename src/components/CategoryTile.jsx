import React from "react";
import { Link } from "react-router-dom";
import "../style/style.css";

export default function CategoryTile({ title, to, image }) {
  return (
    <Link to={to} className="category-tile">
      <div className="category-content">
        <img src={image} alt={title} />
        <h4>{title}</h4>
        <p>Shop now</p>
      </div>
    </Link>
  );
}
