function Inicio({ onIrParaServicos }) {
  const dataAtual = new Date().toLocaleDateString("pt-BR");

  return (
    <section id="inicio">
      <h2>Cuide do meio ambiente!</h2>
      <p>
        O Ciclobyte incentiva o reuso, o conserto e a reciclagem eletrônica
        para ajudar a construir um mundo melhor.
      </p>
      <p>Data atual: {dataAtual}</p>

      <section id="servico">
        <h3>Nosso serviço</h3>
        <p>
          Ajudamos a incentivar o reaproveitamento e o descarte correto de
          materiais e aparelhos eletrônicos.
        </p>
      </section>

      <section id="beneficios">
        <h3>Benefícios da reciclagem</h3>
        <p>Reduz a poluição.</p>
        <p>Economiza recursos naturais.</p>
        <p>Ajuda a preservar o meio ambiente.</p>
      </section>

      <button type="button" onClick={onIrParaServicos}>
        Ver serviços e produtos
      </button>
    </section>
  );
}

export default Inicio;