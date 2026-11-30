function Pedidos({
  itens,
  total,
  formaPagamento,
  onMudarPagamento,
  onRemover,
  onLimpar,
  onFinalizar,
  comprovanteVisivel
}) {
  return (
    <section className="pedidos">
      <h2>Seu pedido / solicitação</h2>

      {itens.length === 0 ? (
        <p className="mensagem-vazia">
          Seu pedido está vazio. Escolha um serviço ou produto para começar.
        </p>
      ) : (
        <>
          <ul className="lista-pedido">
            {itens.map((item) => (
              <li className="item-pedido" key={item.idPedido}>
                <span className="item-nome">{item.nome}</span>
                <span className="item-preco">
                  {item.preco === 0 ? "Gratuito" : `R$ ${item.preco},00`}
                </span>
                <button
                  type="button"
                  className="btn-remover"
                  onClick={() => onRemover(item.idPedido)}
                >
                  Remover
                </button>
              </li>
            ))}
          </ul>

          <div className="pagamento">
            <label htmlFor="pagamento">Forma de pagamento</label>
            <select
              id="pagamento"
              value={formaPagamento}
              onChange={(e) => onMudarPagamento(e.target.value)}
            >
              <option value="">Escolher depois</option>
              <option value="Dinheiro">Dinheiro</option>
              <option value="Pix">Pix</option>
              <option value="Cartão">Cartão</option>
            </select>
          </div>

          <p className="total">Total: R$ {total},00</p>

          <div className="acoes">
            <button type="button" className="btn-comprovante" onClick={onFinalizar}>
              Ver comprovante
            </button>
            <button type="button" className="btn-limpar" onClick={onLimpar}>
              Limpar pedido
            </button>
          </div>

          {comprovanteVisivel && (
            <div className="comprovante">
              <h3>Comprovante de Solicitação</h3>
              <p>Total de itens: {itens.length}</p>
              <p>Forma de pagamento: {formaPagamento || "Escolher depois"}</p>
              <p>Valor total: R$ {total},00</p>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default Pedidos;