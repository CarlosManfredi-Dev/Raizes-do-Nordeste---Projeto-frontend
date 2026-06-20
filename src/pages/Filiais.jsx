export default function Filiais() {
  const filiais = [
    {
      nome: "Fortleza - CE",
    },
    {
      nome: "São Luis - MA",
    },
    {
      nome: "Teresina - PI",
    },
  ];

  return (
    <div className="container">
      <h1>Nossas Filiais</h1>

      <div className="produtos-grid">
        {filiais.map((filial, index) => (
          <div key={index} className="card">
            <h2>{filial.nome}</h2>

            <p> {filial.endereco}</p>

            <p> {filial.telefone}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
