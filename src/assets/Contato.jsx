import { useState } from "react";

function Contato() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");
  const [enviado, setEnviado] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    if (!nome.trim() || !email.trim() || !mensagem.trim()) {
      setErro("Preencha todos os campos antes de enviar.");
      setEnviado(false);
      return;
    }

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValido) {
      setErro("Digite um endereço de e-mail válido (ex.: nome@exemplo.com).");
      setEnviado(false);
      return;
    }

    setErro("");
    setEnviado(true);
    setNome("");
    setEmail("");
    setMensagem("");
  }

  return (
    <section id="contato">
      <h2>Contato</h2>
      <p>Fale com a Ciclobyte para dúvidas, orçamentos ou descarte eletrônico.</p>

      <form onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="nome">Nome</label>
          <input
            id="nome"
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Seu nome completo"
          />
        </div>

        <div>
          <label htmlFor="email">E-mail</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="seuemail@exemplo.com"
          />
        </div>

        <div>
          <label htmlFor="mensagem">Mensagem</label>
          <textarea
            id="mensagem"
            rows="4"
            value={mensagem}
            onChange={(e) => setMensagem(e.target.value)}
            placeholder="Descreva seu aparelho, serviço ou dúvida"
          />
        </div>

        <button type="submit">Enviar mensagem</button>
      </form>

      {erro && <p className="erro-form">{erro}</p>}

      {enviado && (
        <p className="confirmacao-form">
          Mensagem enviada com sucesso! A equipe Ciclobyte retornará em breve.
        </p>
      )}
    </section>
  );
}

export default Contato;