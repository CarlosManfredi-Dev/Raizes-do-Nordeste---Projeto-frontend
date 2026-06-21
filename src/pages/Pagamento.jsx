import { useState, useContext } from "react";
import { FidelidadeContext } from "../context/FidelidadeContext";

export default function Pagamento() {
  const [pago, setPago] = useState(false);

  const [formaPagamento, setFormaPagamento] = useState("PIX");

  const [numeroCartao, setNumeroCartao] = useState("");
  const [validade, setValidade] = useState("");
  const [cvv, setCvv] = useState("");

  const { adicionarPontos } = useContext(FidelidadeContext);

  const realizarPagamento = () => {
    if (formaPagamento === "Cartão de Crédito") {
      if (!numeroCartao || !validade || !cvv) {
        alert("Preencha todos os dados do cartão.");
        return;
      }
    }

    setTimeout(() => {
      adicionarPontos(50);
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

            <select
              value={formaPagamento}
              onChange={(e) => setFormaPagamento(e.target.value)}
            >
              <option>PIX</option>
              <option>Cartão de Crédito</option>
              <option>Dinheiro</option>
            </select>

            {formaPagamento === "Cartão de Crédito" && (
              <>
                <input
                  type="text"
                  placeholder="Número do Cartão"
                  value={numeroCartao}
                  onChange={(e) => setNumeroCartao(e.target.value)}
                />

                <input
                  type="text"
                  placeholder="Validade (MM/AA)"
                  value={validade}
                  onChange={(e) => setValidade(e.target.value)}
                />

                <input
                  type="password"
                  placeholder="Código de Segurança (CVV)"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value)}
                />
              </>
            )}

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
