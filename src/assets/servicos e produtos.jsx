import { useState } from "react";

const itensCatalogo = [
  // ================= SERVIÇOS (20) =================
  { id: 1, nome: "Diagnóstico técnico completo", tipo: "servico", categoria: "manutencao", preco: 60 },
  { id: 2, nome: "Troca de tela e display", tipo: "servico", categoria: "manutencao", preco: 220 },
  { id: 3, nome: "Substituição de bateria", tipo: "servico", categoria: "manutencao", preco: 140 },
  { id: 4, nome: "Reparo de conector de carga", tipo: "servico", categoria: "manutencao", preco: 110 },
  { id: 5, nome: "Limpeza interna e troca de pasta térmica", tipo: "servico", categoria: "manutencao", preco: 95 },
  { id: 6, nome: "Reparo de teclado, touchpad e botões", tipo: "servico", categoria: "manutencao", preco: 120 },
  { id: 7, nome: "Troca de alto-falante, microfone e câmera", tipo: "servico", categoria: "manutencao", preco: 105 },
  { id: 8, nome: "Recuperação após contato com líquido", tipo: "servico", categoria: "manutencao", preco: 180 },
  { id: 9, nome: "Reparo em placa-mãe e soldagem SMD", tipo: "servico", categoria: "manutencao", preco: 250 },
  { id: 10, nome: "Manutenção de consoles e controles", tipo: "servico", categoria: "manutencao", preco: 130 },

  { id: 11, nome: "Formatação e instalação de sistema", tipo: "servico", categoria: "sistema_dados", preco: 90 },
  { id: 12, nome: "Otimização de desempenho e inicialização", tipo: "servico", categoria: "sistema_dados", preco: 75 },
  { id: 13, nome: "Upgrade de SSD e memória RAM", tipo: "servico", categoria: "sistema_dados", preco: 85 },
  { id: 14, nome: "Backup e transferência de dados", tipo: "servico", categoria: "sistema_dados", preco: 80 },
  { id: 15, nome: "Recuperação de dados lógicos", tipo: "servico", categoria: "sistema_dados", preco: 190 },
  { id: 16, nome: "Remoção de malwares e ajustes de segurança", tipo: "servico", categoria: "sistema_dados", preco: 95 },

  { id: 17, nome: "Coleta e triagem de lixo eletrônico", tipo: "servico", categoria: "reciclagem", preco: 0 },
  { id: 18, nome: "Higienização e apagamento seguro de dados", tipo: "servico", categoria: "reciclagem", preco: 50 },
  { id: 19, nome: "Recondicionamento de equipamentos usados", tipo: "servico", categoria: "reciclagem", preco: 160 },
  { id: 20, nome: "Consultoria de reuso e descarte consciente", tipo: "servico", categoria: "reciclagem", preco: 40 },

  // ================= PRODUTOS (30) =================
  { id: 21, nome: "Notebook recondicionado básico", tipo: "produto", categoria: "recondicionados", preco: 950 },
  { id: 22, nome: "Notebook recondicionado intermediário", tipo: "produto", categoria: "recondicionados", preco: 1450 },
  { id: 23, nome: "Desktop compacto recondicionado", tipo: "produto", categoria: "recondicionados", preco: 890 },
  { id: 24, nome: "Smartphone recondicionado", tipo: "produto", categoria: "recondicionados", preco: 720 },
  { id: 25, nome: "Tablet recondicionado", tipo: "produto", categoria: "recondicionados", preco: 540 },
  { id: 26, nome: "Monitor recondicionado", tipo: "produto", categoria: "recondicionados", preco: 420 },

  { id: 27, nome: "SSD SATA 240 GB", tipo: "produto", categoria: "pecas", preco: 140 },
  { id: 28, nome: "SSD SATA 480 GB", tipo: "produto", categoria: "pecas", preco: 210 },
  { id: 29, nome: "SSD NVMe 500 GB", tipo: "produto", categoria: "pecas", preco: 260 },
  { id: 30, nome: "Memória RAM DDR4 8 GB", tipo: "produto", categoria: "pecas", preco: 150 },
  { id: 31, nome: "Memória RAM DDR4 16 GB", tipo: "produto", categoria: "pecas", preco: 270 },
  { id: 32, nome: "Memória RAM DDR3 8 GB", tipo: "produto", categoria: "pecas", preco: 120 },
  { id: 33, nome: "Bateria substituta para notebook", tipo: "produto", categoria: "pecas", preco: 190 },
  { id: 34, nome: "Bateria substituta para smartphone", tipo: "produto", categoria: "pecas", preco: 95 },
  { id: 35, nome: "Fonte de alimentação para notebook", tipo: "produto", categoria: "pecas", preco: 110 },
  { id: 36, nome: "Cooler / ventoinha de reposição", tipo: "produto", categoria: "pecas", preco: 65 },
  { id: 37, nome: "Cabo flat / conector de reposição", tipo: "produto", categoria: "pecas", preco: 55 },

  { id: 38, nome: "Carregador de parede USB-C rápido", tipo: "produto", categoria: "cabos_perifericos", preco: 75 },
  { id: 39, nome: "Cabo USB-C reforçado", tipo: "produto", categoria: "cabos_perifericos", preco: 40 },
  { id: 40, nome: "Cabo HDMI de alta velocidade", tipo: "produto", categoria: "cabos_perifericos", preco: 45 },
  { id: 41, nome: "Filtro de linha com proteção contra surtos", tipo: "produto", categoria: "cabos_perifericos", preco: 85 },
  { id: 42, nome: "Régua de tomadas com chave liga/desliga", tipo: "produto", categoria: "cabos_perifericos", preco: 55 },
  { id: 43, nome: "Mouse sem fio ergonômico", tipo: "produto", categoria: "cabos_perifericos", preco: 70 },
  { id: 44, nome: "Teclado ABNT2 com fio", tipo: "produto", categoria: "cabos_perifericos", preco: 65 },
  { id: 45, nome: "Hub USB 4 portas", tipo: "produto", categoria: "cabos_perifericos", preco: 60 },
  { id: 46, nome: "Adaptador USB para rede RJ45", tipo: "produto", categoria: "cabos_perifericos", preco: 50 },
  { id: 47, nome: "Case externo para HD/SSD 2,5\"", tipo: "produto", categoria: "cabos_perifericos", preco: 65 },

  { id: 48, nome: "Kit de limpeza para telas e eletrônicos", tipo: "produto", categoria: "cuidado_eco", preco: 35 },
  { id: 49, nome: "Ar comprimido / pincel antiestático", tipo: "produto", categoria: "cuidado_eco", preco: 45 },
  { id: 50, nome: "Caixa organizadora para descarte doméstico", tipo: "produto", categoria: "cuidado_eco", preco: 30 }
];

const filtros = [
  { valor: "todos", rotulo: "Todos" },
  { valor: "servicos_todos", rotulo: "Serviços (20)" },
  { valor: "produtos_todos", rotulo: "Produtos (30)" },
  { valor: "manutencao", rotulo: "Manutenção" },
  { valor: "sistema_dados", rotulo: "Sistema e Dados" },
  { valor: "reciclagem", rotulo: "Reciclagem" },
  { valor: "recondicionados", rotulo: "Recondicionados" },
  { valor: "pecas", rotulo: "Peças" },
  { valor: "cabos_perifericos", rotulo: "Cabos e Periféricos" },
  { valor: "cuidado_eco", rotulo: "Cuidado e Coleta" }
];

function ServicosEProdutos({ onAdicionar, quantidadePedido, onIrParaPedido }) {
  const [filtroAtivo, setFiltroAtivo] = useState("todos");

  const itensFiltrados = itensCatalogo.filter((item) => {
    if (filtroAtivo === "todos") return true;
    if (filtroAtivo === "servicos_todos") return item.tipo === "servico";
    if (filtroAtivo === "produtos_todos") return item.tipo === "produto";
    return item.categoria === filtroAtivo;
  });

  return (
    <section className="cardapio">
      <h2>Serviços e Produtos</h2>

      <div className="filtros">
        {filtros.map((filtro) => (
          <button
            type="button"
            key={filtro.valor}
            className={filtro.valor === filtroAtivo ? "filtro ativo" : "filtro"}
            onClick={() => setFiltroAtivo(filtro.valor)}
          >
            {filtro.rotulo}
          </button>
        ))}
      </div>

      <div className="lista-produtos">
        {itensFiltrados.map((item) => (
          <div className="produto" key={item.id}>
            <h3>{item.nome}</h3>
            <p>{item.preco === 0 ? "Gratuito" : `R$ ${item.preco},00`}</p>
            <button type="button" onClick={() => onAdicionar(item)}>
              Adicionar
            </button>
          </div>
        ))}
      </div>

      <div className="resumo-etapa">
        <p>Itens na solicitação/pedido: {quantidadePedido}</p>
        <button type="button" onClick={onIrParaPedido}>
          Ir para Pedidos / Solicitação
        </button>
      </div>
    </section>
  );
}

export default ServicosEProdutos;