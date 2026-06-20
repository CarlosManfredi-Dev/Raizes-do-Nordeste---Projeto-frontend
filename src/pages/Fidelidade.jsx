import { useContext } from "react";
import { FidelidadeContext } from "../context/FidelidadeContext";

export default function Fidelidade() {
  const { pontos } = useContext(FidelidadeContext);

  console.log("Pontos:", pontos);
  return (
    <div className="container">
      <div className="card">
        <h1>Programa Fidelidade</h1>

        <h2>⭐ Seus Pontos: {pontos}</h2>

        <hr />

        <h3>Recompensas</h3>

        <p>50 pontos → Refrigerante grátis</p>

        <p>100 pontos → Sobremesa grátis</p>

        <p>200 pontos → 20% de desconto</p>
      </div>
    </div>
  );
}
