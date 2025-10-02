import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GlobalContext } from "../context/GlobalState";
import "../style/style.css";

export default function Header() {
  const { user, cart, logout } = useContext(GlobalContext);
  const navigate = useNavigate();

  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="brand">Modern Walk</Link>
        <nav>
          <Link to="/mens-clothing">Mens</Link>
          <Link to="/womens-clothing">Womens</Link>
          <Link to="/cart">Cart</Link>
        </nav>
        <div className="actions">
          <button onClick={() => navigate("/cart")}>
            🛒 {cart.length > 0 && `(${cart.length})`}
          </button>
          {user ? (
            <>
             
              <button onClick={() => { logout(); navigate("/"); }}>
                Logout
              </button>
            </>
          ) : (
            <button onClick={() => navigate("/login")}>Login</button>
          )}
        </div>
      </div>
    </header>
  );
}
