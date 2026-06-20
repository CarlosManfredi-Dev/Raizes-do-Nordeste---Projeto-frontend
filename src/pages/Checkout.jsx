import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Checkout() {
  const { cart } = useContext(CartContext);

  const total = cart.reduce((acc, item) => acc + item.preco, 0);

  return (
    <div className="container">
      <div className="card">
        <h1>Checkout</h1>

        <input type="text" placeholder="Nome Completo" />

        <input type="text" placeholder="Endereço" />

        <select>
          <option>Retirada na Loja</option>
          <option>Entrega</option>
        </select>

        <select>
          <option>PIX</option>
          <option>Cartão</option>
          <option>Dinheiro</option>
        </select>

        <h2>Total: R$ {total.toFixed(2)}</h2>

        <Link to="/pagamento">
          <button className="btn">Ir para Pagamento</button>
        </Link>
      </div>
    </div>
  );
}
