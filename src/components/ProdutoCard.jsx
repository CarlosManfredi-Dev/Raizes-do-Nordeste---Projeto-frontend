export default function ProdutoCard({ produto, addItem }) {
  return (
    <div className="card">
      <h3>{produto.nome}</h3>

      <p>{produto.descricao}</p>

      <h4>R$ {produto.preco}</h4>

      <button className="btn" onClick={() => addItem(produto)}>
        Adicionar
      </button>
    </div>
  );
}
