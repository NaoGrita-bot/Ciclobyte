import { useState } from "react";
import "./App.css";

import Inicio from "./assets/inicio";
import SobreNos from "./assets/sobre nos";
import ServicosEProdutos from "./assets/servicos e produtos";
import Pedidos from "./assets/pedidos";
import Contato from "./assets/Contato";

const paginas = [
  { id: "inicio", rotulo: "Início" },
  { id: "sobre", rotulo: "Sobre Nós" },
  { id: "servicos", rotulo: "Serviços e Produtos" },
  { id: "pedidos", rotulo: "Pedidos" },
  { id: "contato", rotulo: "Contato" }
];

function App() {
  const [paginaAtual, setPaginaAtual] = useState("inicio");
  const [itensPedido, setItensPedido] = useState([]);
  const [formaPagamento, setFormaPagamento] = useState("");
  const [comprovanteVisivel, setComprovanteVisivel] = useState(false);

  function adicionarItem(item) {
    const novoItem = {
      ...item,
      idPedido: `${item.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    };
    setItensPedido((anterior) => [...anterior, novoItem]);
    setComprovanteVisivel(false);
  }

  function removerItem(idPedido) {
    setItensPedido((anterior) => anterior.filter((item) => item.idPedido !== idPedido));
    setComprovanteVisivel(false);
  }

  function limparPedido() {
    setItensPedido([]);
    setFormaPagamento("");
    setComprovanteVisivel(false);
  }

  const totalPedido = itensPedido.reduce((soma, item) => soma + item.preco, 0);

  return (
    <>
      <header>
        <h1>Ciclobyte</h1>
        <p>Bem-vindo ao nosso site!</p>

        <nav>
          <ul>
            {paginas.map((pagina) => (
              <li key={pagina.id}>
                <button
                  type="button"
                  className={paginaAtual === pagina.id ? "menu-link ativo" : "menu-link"}
                  onClick={() => setPaginaAtual(pagina.id)}
                >
                  {pagina.rotulo}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        {paginaAtual === "inicio" && (
          <Inicio onIrParaServicos={() => setPaginaAtual("servicos")} />
        )}

        {paginaAtual === "sobre" && <SobreNos />}

        {paginaAtual === "servicos" && (
          <ServicosEProdutos
            onAdicionar={adicionarItem}
            quantidadePedido={itensPedido.length}
            onIrParaPedido={() => setPaginaAtual("pedidos")}
          />
        )}

        {paginaAtual === "pedidos" && (
          <Pedidos
            itens={itensPedido}
            total={totalPedido}
            formaPagamento={formaPagamento}
            onMudarPagamento={setFormaPagamento}
            onRemover={removerItem}
            onLimpar={limparPedido}
            onFinalizar={() => setComprovanteVisivel(true)}
            comprovanteVisivel={comprovanteVisivel}
          />
        )}

        {paginaAtual === "contato" && <Contato />}
      </main>

      <footer>
        <p>Ciclobyte - Todos os direitos reservados.</p>
      </footer>
    </>
  );
}

export default App;