export default function Inicio() {
  return (
    <>
      <header>
        <h1>Ciclobyte</h1>
        <p>Bem-vindo ao nosso site!</p>

        <nav>
          <li><a href="#inicio">Início</a></li>
          <li><a href="#servico">Serviços</a></li>
          <li><a href="#beneficios">Benefícios</a></li>
          <li><a href="#atendimento">Atendimento</a></li>
        </nav>
      </header>

      <main>

        <section id="inicio">
          <h2>Cuide do meio ambiente!</h2>

          <p>
            O Ciclobyte incentiva o reuso e a reciclagem
            para ajudar a construir um mundo melhor.
          </p>

          <p>Data atual: {new Date().toLocaleDateString('pt-BR')}</p>
        </section>

        <section id="servico">
          <h2>Nosso serviço</h2>

          <p>
            Ajudamos a incentivar o reaproveitamento
            e o descarte correto de materiais.
          </p>
        </section>

        <section id="beneficios">
          <h2>Benefícios da reciclagem</h2>

          <p>Reduz a poluição.</p>
          <p>Economiza recursos naturais.</p>
          <p>Ajuda a preservar o meio ambiente.</p>
        </section>

        <section id="atendimento">
          <h2>Precisa de atendimento?</h2>

          <p>Entre em contato conosco!</p>

          <a href="/atendimento">
            Acessar formulário
          </a>
        </section>

      </main>

      <footer>
        <p>Ciclobyte - Todos os direitos reservados.</p>
      </footer>
    </>
  )
}
