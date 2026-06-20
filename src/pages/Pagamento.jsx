import { useState, useContext } from "react";
import { FidelidadeContext } from "../context/FidelidadeContext";
import { CartContext } from "../context/CartContext";

export default function Pagamento() {
  const [pago, setPago] = useState(false);
  const { limparCarrinho } = useContext(CartContext);

  const { adicionarPontos } = useContext(FidelidadeContext);

  const realizarPagamento = () => {
    setTimeout(() => {
      adicionarPontos(50);
      limparCarrinho();
      setPago(true);

      console.log("50 pontos adicionados");

      setPago(true);
    }, 2000);
  };
  return (
    <div className="container">
      <div className="card">
        {!pago ? (
          <>
            <h1>Pagamento</h1>

            <p>Escolha a forma de pagamento:</p>

            <select>
              <option>PIX</option>
              <option>Cartão de Crédito</option>
              <option>Dinheiro</option>
            </select>

            <button className="btn" onClick={realizarPagamento}>
              Pagar Agora
            </button>
          </>
        ) : (
          <>
            <h1>✅ Pagamento Aprovado</h1>

            <p>Seu pedido foi recebido com sucesso.</p>
            <p>⭐ Você ganhou 50 pontos de fidelidade!</p>
          </>
        )}
      </div>
    </div>
  );
}
