import React, { createContext, useState } from "react";

export const GlobalContext = createContext();

export const GlobalProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);

  const login = ({ username, password }) => {
    if (username === "Admin" && password === "1234") {
      setUser({ username });
      return true;
    } else {
      alert("Invalid credentials");
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    setCart([]);
  };

  const addToCart = (product) => {
    if (!user) return alert("Please login first");
    const exist = cart.find((p) => p.id === product.id);
    if (exist) {
      setCart(cart.map(p => p.id === product.id ? { ...p, qty: p.qty + 1 } : p));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(p => p.id !== id));
  };

  return (
    <GlobalContext.Provider value={{ user, login, logout, cart, addToCart, removeFromCart }}>
      {children}
    </GlobalContext.Provider>
  );
};
