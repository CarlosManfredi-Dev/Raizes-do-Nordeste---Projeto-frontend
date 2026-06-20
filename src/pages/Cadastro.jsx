import { useState } from "react";
import { Link } from "react-router-dom";

export default function Cadastro() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [aceitouLgpd, setAceitouLgpd] = useState(false);

  const cadastrar = () => {
    if (!aceitouLgpd) {
      alert("Você precisa aceitar a Política de Privacidade para continuar.");
      return;
    }

    const usuario = {
      nome,
      email,
      senha,
    };

    localStorage.setItem("usuario", JSON.stringify(usuario));

    alert("Cadastro realizado com sucesso!");
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Cadastro</h1>

        <input
          type="text"
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />

        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />

        <div style={{ margin: "15px 0" }}>
          <label>
            <input
              type="checkbox"
              checked={aceitouLgpd}
              onChange={(e) => setAceitouLgpd(e.target.checked)}
              style={{
                width: "auto",
                marginRight: "10px",
              }}
            />
            Li e aceito a{" "}
            <Link to="/privacidade">Política de Privacidade (LGPD)</Link>
          </label>
        </div>

        <button className="btn" onClick={cadastrar} disabled={!aceitouLgpd}>
          Cadastrar
        </button>
      </div>
    </div>
  );
}
