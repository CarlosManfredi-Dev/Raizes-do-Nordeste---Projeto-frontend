import { createContext, useState } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("carrinho")) || [],
  );

  const addItem = (produto) => {
    const novoCarrinho = [...cart, produto];

    setCart(novoCarrinho);

    localStorage.setItem("carrinho", JSON.stringify(novoCarrinho));
  };

  const removeItem = (id) => {
    const novoCarrinho = cart.filter((item) => item.id !== id);

    setCart(novoCarrinho);

    localStorage.setItem("carrinho", JSON.stringify(novoCarrinho));
  };

  const limparCarrinho = () => {
    setCart([]);

    localStorage.removeItem("carrinho");
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addItem,
        removeItem,
        limparCarrinho,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
