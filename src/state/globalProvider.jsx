import React, { useState } from "react";
import GlobalContext from "./globalContext";

function GlobalProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState({ id: 62, name: "Dustin" });

  function addProductToCart(prod) {
    setCart(prev => [...prev, prod]);
  }

  function clearCart() {
    setCart([]);
  }

  function removeProductFromCart(productId) {
    const updatedCart = cart.filter(item => item.id !== productId); // use id if that's your product shape
    setCart(updatedCart);
  }

  return (
    <GlobalContext.Provider
      value={{
        cart,
        user,
        setUser, // <-- expose this so components can update user
        addProductToCart,
        clearCart,
        removeProductFromCart,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}

export default GlobalProvider;