import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const navigate = useNavigate();

  const fazerLogin = () => {
    const usuario = JSON.parse(localStorage.getItem("usuario"));

    if (!usuario) {
      alert("Nenhum usuário cadastrado.");
      return;
    }

    if (email === usuario.email && senha === usuario.senha) {
      localStorage.setItem("logado", "true");

      alert(`Bem-vindo ${usuario.nome}!`);

      navigate("/");
    } else {
      alert("E-mail ou senha incorretos.");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Login</h1>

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

        <button className="btn" onClick={fazerLogin}>
          Entrar
        </button>
      </div>
    </div>
  );
}
