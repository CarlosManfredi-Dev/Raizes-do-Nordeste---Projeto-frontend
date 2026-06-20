import { useState, useEffect } from "react";

export default function CookieBanner() {
  const [mostrar, setMostrar] = useState(false);

  useEffect(() => {
    const aceitou = localStorage.getItem("cookiesAceitos");

    if (!aceitou) {
      setMostrar(true);
    }
  }, []);

  const aceitarCookies = () => {
    localStorage.setItem("cookiesAceitos", "true");
    setMostrar(false);
  };

  if (!mostrar) return null;

  return (
    <div className="cookie-banner">
      <p>
        Este site utiliza cookies e armazenamento local para melhorar sua
        experiência, conforme a LGPD.
      </p>

      <button className="btn" onClick={aceitarCookies}>
        Aceitar
      </button>
    </div>
  );
}
