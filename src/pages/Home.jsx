import banner from "../assets/banner-nordeste.jpg";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div>
      <div className="banner">
        <img src={banner} alt="Raízes do Nordeste" />

        <div className="banner-content">
          <h1>Rede Raízes do Nordeste</h1>

          <p>Sabores autênticos do Nordeste na sua mesa</p>

          <button className="btn" onClick={() => navigate("/cardapio")}>
            Fazer Pedido
          </button>
        </div>
      </div>

      <section className="destaques">
        <h2>Pratos Mais Vendidos</h2>

        <div className="cards-home">
          <div className="card-home">
            <h3>Baião Nordestino</h3>
            <p>O sabor tradicional do Nordeste.</p>
          </div>

          <div className="card-home">
            <h3>Tapioca Especial</h3>
            <p>Queijo coalho e carne seca.</p>
          </div>

          <div className="card-home">
            <h3>Cuscuz Nordestino</h3>
            <p>Receita típica da região.</p>
          </div>
        </div>
      </section>

      <section className="fidelidade-home">
        <h2>Programa Fidelidade</h2>

        <p>
          Acumule pontos em cada compra e troque por recompensas exclusivas.
        </p>
      </section>
    </div>
  );
}
