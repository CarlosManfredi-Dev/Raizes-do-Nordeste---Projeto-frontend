import { Link } from "react-router-dom";
import { useState } from "react";
import logo from "../assets/logo.png";

export default function Navbar() {
  const [menuAberto, setMenuAberto] = useState(false);

  const usuario = JSON.parse(localStorage.getItem("usuario"));

  return (
    <nav className="navbar">
      <div className="logo">
        <img src={logo} alt="Raízes do Nordeste" />
        <span>Raízes do Nordeste</span>
      </div>

      <button className="menu-btn" onClick={() => setMenuAberto(!menuAberto)}>
        ☰
      </button>

      <div className={`nav-links ${menuAberto ? "ativo" : ""}`}>
        {usuario && <span className="usuario">Olá, {usuario.nome}</span>}

        <Link to="/">Home</Link>
        <Link to="/cardapio">Cardápio</Link>
        <Link to="/carrinho">Carrinho</Link>
        <Link to="/fidelidade">Fidelidade</Link>
        <Link to="/filiais">Filiais</Link>
        <Link to="/login">Login</Link>
        <Link to="/cadastro">Cadastro</Link>
      </div>
    </nav>
  );
}
