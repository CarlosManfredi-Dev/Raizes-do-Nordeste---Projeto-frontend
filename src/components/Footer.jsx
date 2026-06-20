import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <h3>Rede Raízes do Nordeste</h3>

      <p>📍 Nordeste</p>

      <p>📞 (99) 99999-9999</p>

      <p>📧 contato@raizesdonordeste.com</p>
      <p>
        <br />
        Privacidade e Segurança: Este sistema processa dados em estrita
        conformidade com a Lei Geral de Proteção de Dados (LGPD). As informações
        recolhidas são utilizadas exclusivamente para a autenticação de contas,
        segurança das operações e processamento logístico dos pedidos. © 2026
        Raízes do Nordeste. Todos os direitos reservados.
        <br />
      </p>
      <p>
        <Link to="/privacidade" style={{ color: "white" }}>
          Política de Privacidade (LGPD)
        </Link>
      </p>
    </footer>
  );
}
