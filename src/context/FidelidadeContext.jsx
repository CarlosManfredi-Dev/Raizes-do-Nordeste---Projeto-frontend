import { createContext, useState } from "react";

export const FidelidadeContext = createContext();

export function FidelidadeProvider({ children }) {
  const [pontos, setPontos] = useState(
    Number(localStorage.getItem("pontos")) || 0,
  );

  const adicionarPontos = (valor) => {
    const novosPontos = pontos + valor;

    setPontos(novosPontos);

    localStorage.setItem("pontos", novosPontos);
  };

  return (
    <FidelidadeContext.Provider
      value={{
        pontos,
        adicionarPontos,
      }}
    >
      {children}
    </FidelidadeContext.Provider>
  );
}
