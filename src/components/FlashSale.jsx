import React, { useContext } from "react";
import { GlobalContext } from "../context/GlobalState";
import "../style/style.css";

// Local flash sale images
import mensSale1 from "../assets/mens/m1.jpg";
import mensSale2 from "../assets/mens/m11.jpg";
import womensSale1 from "../assets/womens/w1.jpg";
import mensSale3 from "../assets/mens/m5.jpg";
import womensSale2 from "../assets/womens/w10.jpg";
import womensSale3 from "../assets/womens/w16.jpg";                        
import mensSale4 from "../assets/mens/m6.jpg";
import womensSale4 from "../assets/womens/w3.jpg";

export default function FlashSale() {
  const { addToCart, buyNow } = useContext(GlobalContext); 

  const items = [
    { id: 1, title: "Mens Special", price: 799, image: mensSale1 },
    { id: 2, title: "Mens Special", price: 899, image: mensSale2 },
    { id: 3, title: "Womens Special", price: 599, image: womensSale1 },
    { id: 4, title: "Mens Special", price: 999, image: mensSale3 },
    { id: 5, title: "Womens Special", price: 999, image: womensSale2 },
    { id: 6, title: "Womens Special", price: 459, image: womensSale3 },
    { id: 7, title: "Mens Special", price: 399, image: mensSale4 },
    { id: 8, title: "Womens Special", price: 150, image: womensSale4 },
  ];

  return (
    <section className="flash-sale">
      <h2>Flash Sale</h2>
      <div className="flash-grid">
        {items.map((prod) => (
          <div key={prod.id} className="flash-item">
            <img src={prod.image} alt={prod.title} />
            <h4>{prod.title}</h4>
            <p>${prod.price}</p>

            <div className="button-group">
              <button className="buy-now" onClick={() => buyNow(prod)}>
                Buy Now
              </button>
              <button className="add-to-cart" onClick={() => addToCart(prod)}>
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
