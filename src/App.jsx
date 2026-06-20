import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Cadastro from "./pages/Cadastro";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CookieBanner from "./components/CookieBanner";
import Privacidade from "./pages/Privacidade";

import Home from "./pages/Home";
import Cardapio from "./pages/Cardapio";
import Carrinho from "./pages/Carrinho";
import Checkout from "./pages/Checkout";
import Pagamento from "./pages/Pagamento";
import Fidelidade from "./pages/Fidelidade";
import Filiais from "./pages/Filiais";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cardapio" element={<Cardapio />} />
          <Route path="/carrinho" element={<Carrinho />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cadastro" element={<Cadastro />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/pagamento" element={<Pagamento />} />
          <Route path="/fidelidade" element={<Fidelidade />} />
          <Route path="/filiais" element={<Filiais />} />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
