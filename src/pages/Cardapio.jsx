import { produtos } from "../data/produtos";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Cardapio() {
  const { cart, addItem } = useContext(CartContext);

  return (
    <div className="container">
      <h1>Cardápio</h1>

      <p>Itens no carrinho: {cart.length}</p>

      <div className="produtos-grid">
        {produtos.map((produto) => (
          <div key={produto.id} className="card">
            <img
              src={produto.imagem}
              alt={produto.nome}
              className="produto-img"
            />

            <h3>{produto.nome}</h3>

            <p>{produto.descricao}</p>

            <h4>R$ {produto.preco.toFixed(2)}</h4>

            <button className="btn" onClick={() => addItem(produto)}>
              Adicionar ao Carrinho
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
