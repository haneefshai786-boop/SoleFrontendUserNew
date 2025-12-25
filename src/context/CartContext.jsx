import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item) => {
    const exist = cart.find(p => p._id === item._id);
    if (exist) {
      setCart(cart.map(p => p._id === item._id ? { ...p, qty: p.qty + 1 } : p));
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  const addQty = (id) => {
    setCart(cart.map(p => p._id === id ? { ...p, qty: p.qty + 1 } : p));
  };

  const reduceQty = (id) => {
    setCart(cart.map(p => p._id === id ? { ...p, qty: p.qty - 1 } : p).filter(p => p.qty > 0));
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider value={{ cart, addToCart, addQty, reduceQty, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
