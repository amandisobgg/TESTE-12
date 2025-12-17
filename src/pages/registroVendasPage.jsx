import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import NavBarVendasProdutos from "../componentes/NavBar/navBarVendasProdutos.jsx";
import vendedorController from "../controller/vendedorController";
import vendaController from "../controller/vendaController";
import produtoController from "../controller/produtoController";
import "./registroVendasPage.css";

export default function RegistroVendasPage() {
  const [produtos, setProdutos] = useState([]);
  const [produtosDisponiveis, setProdutosDisponiveis] = useState([]);
  const [vendedores, setVendedores] = useState([]);
  const [vendedorSelecionado, setVendedorSelecionado] = useState("");
  const [statusPagamento, setStatusPagamento] = useState("Dinheiro");
  const [dataVenda, setDataVenda] = useState("");
  const [termoBusca, setTermoBusca] = useState("");
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);
  const [quantidadeSelecionada, setQuantidadeSelecionada] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    setVendedores(vendedorController.listarVendedores() || []);
    setProdutosDisponiveis(produtoController.listarProdutos() || []);
  }, []);

  const produtosFiltrados = termoBusca.trim() === ""
    ? []
    : produtosDisponiveis.filter(p =>
        p.nome.toLowerCase().includes(termoBusca.toLowerCase())
      );

  const handleSelecionarProduto = (produto) => {
    setProdutoSelecionado(produto);
    setTermoBusca(produto.nome);
    setQuantidadeSelecionada(1);
  };

  const adicionarProduto = () => {
    if (!produtoSelecionado) {
      alert("Selecione um produto!");
      return;
    }

    if (quantidadeSelecionada <= 0) {
      alert("Quantidade deve ser maior que 0!");
      return;
    }

    if (quantidadeSelecionada > produtoSelecionado.estoque) {
      alert(`Estoque insuficiente! Disponível: ${produtoSelecionado.estoque}`);
      return;
    }

    const novoProduto = {
      id: Date.now(),
      nome: produtoSelecionado.nome,
      preco: produtoSelecionado.preco,
      quantidade: quantidadeSelecionada
    };

    setProdutos([...produtos, novoProduto]);
    setTermoBusca("");
    setProdutoSelecionado(null);
    setQuantidadeSelecionada(1);
  };

  const removerProduto = (id) => {
    setProdutos(produtos.filter(p => p.id !== id));
  };

  const totalVenda = produtos.reduce((total, p) => total + p.preco * p.quantidade, 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!vendedorSelecionado) {
      alert("Selecione um vendedor!");
      return;
    }
    if (produtos.length === 0) {
      alert("Adicione pelo menos um produto!");
      return;
    }
    const venda = {
      data: dataVenda,
      vendedor: vendedorSelecionado,
      statusPagamento,
      produtos,
      total: totalVenda
    };
    vendaController.adicionarVenda(venda);
    alert("Venda registrada com sucesso!");
    setProdutos([]);
    setDataVenda("");
    setVendedorSelecionado("");
    setStatusPagamento("Dinheiro");
  };

  return (
    <div className="registro-vendas-page">
      <NavBarVendasProdutos />

      <button className="btn-voltar" onClick={() => navigate(-1)}>← Voltar</button>

      <h2>Registro de Vendas</h2>

      <form onSubmit={handleSubmit}>
        <div className="produtos-section">
          <div className="adicionar-produto-area">
            <div className="campo-busca-produto">
              <input
                type="text"
                placeholder="Digite o nome do produto"
                value={termoBusca}
                onChange={(e) => {
                  setTermoBusca(e.target.value);
                  setProdutoSelecionado(null);
                }}
                autoComplete="off"
              />
              {produtosFiltrados.length > 0 && (
                <div className="lista-autocomplete">
                  {produtosFiltrados.map((p) => (
                    <div
                      key={p.id}
                      className="item-autocomplete"
                      onClick={() => handleSelecionarProduto(p)}
                    >
                      <span>{p.nome}</span>
                      <span className="preco-auto">R$ {Number(p.preco).toFixed(2)}</span>
                      <span className="estoque-auto">Est: {p.estoque}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="valor-unidade-area">
              <input
                type="text"
                placeholder="VU"
                value={produtoSelecionado ? `R$ ${Number(produtoSelecionado.preco).toFixed(2)}` : ""}
                readOnly
              />
            </div>

            <div className="quantidade-area">
              <input
                type="number"
                placeholder="Quantidade"
                value={quantidadeSelecionada}
                onChange={(e) => setQuantidadeSelecionada(Number(e.target.value))}
                min="1"
                max={produtoSelecionado ? produtoSelecionado.estoque : 999}
              />
              {produtoSelecionado && (
                <span className="estoque-info">Estoque: {produtoSelecionado.estoque}</span>
              )}
            </div>

            <button type="button" onClick={adicionarProduto} className="btn-adicionar-produto">
              +
            </button>
          </div>

          {produtos.length > 0 && (
            <div className="lista-produtos-adicionados">
              <h3>Itens da Compra</h3>
              {produtos.map((p) => (
                <div key={p.id} className="produto-adicionado">
                  <div className="info-produto">
                    <span className="nome-produto">{p.nome}</span>
                    <span className="valor-produto">R$ {Number(p.preco * p.quantidade).toFixed(2)}</span>
                  </div>
                  <button type="button" className="btn-remover" onClick={() => removerProduto(p.id)}>
                    Excluir
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="info-venda">
          <label>Data da Venda:</label>
          <input type="date" value={dataVenda} onChange={(e) => setDataVenda(e.target.value)} required />

          <label>Status de Pagamento:</label>
          <select value={statusPagamento} onChange={(e) => setStatusPagamento(e.target.value)}>
            <option>Dinheiro</option>
            <option>Pix</option>
            <option>Cartão de Crédito</option>
            <option>Cartão de Débito</option>
          </select>

          <label>Vendedor:</label>
          <select value={vendedorSelecionado} onChange={(e) => setVendedorSelecionado(e.target.value)} required>
            <option value="">Selecione o vendedor</option>
            {vendedores.map((v) => (
              <option key={v.id} value={v.nome}>{v.nome}</option>
            ))}
          </select>

          <p className="total-venda">Total da Venda: R$ {totalVenda.toFixed(2)}</p>
        </div>

        <button type="submit" className="btn-salvar-venda">Salvar Venda</button>
      </form>
    </div>
  );
}