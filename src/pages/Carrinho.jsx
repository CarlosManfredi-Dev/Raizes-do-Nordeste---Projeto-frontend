import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Carrinho() {
  const { cart, removeItem } = useContext(CartContext);

  const total = cart.reduce((acc, item) => acc + item.preco, 0);

  return (
    <div className="container">
      <h1>Carrinho</h1>

      {cart.length === 0 ? (
        <p>Carrinho vazio</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index} className="card">
              <h3>{item.nome}</h3>

              <p>R$ {item.preco.toFixed(2)}</p>

              <button className="btn" onClick={() => removeItem(item.id)}>
                Remover
              </button>
            </div>
          ))}

          <h2>Total: R$ {total.toFixed(2)}</h2>

          <Link to="/checkout">
            <button className="btn">Finalizar Pedido</button>
          </Link>
        </>
      )}
    </div>
  );
}
