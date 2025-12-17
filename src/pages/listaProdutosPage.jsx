import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import produtoController from "../controller/produtoController";

import NavBarProdutos from "../componentes/NavBar/navBarProdutos";
import ProdutoList from "../componentes/produtos/produtoList";

import "./listaProdutosPage.css";

export default function ListaProdutosPage() {
  const [produtos, setProdutos] = useState([]);
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  const carregar = () => {
    setProdutos(produtoController.listarProdutos() || []);
  };

  useEffect(() => {
    carregar();
  }, []);

  const handleView = (p) => navigate(`/produtos/ver/${p.id}`);
  const handleEdit = (p) => navigate(`/produtos/editar/${p.id}`);

  const handleRemove = (id) => {
    if (window.confirm("Deseja realmente excluir este produto?")) {
      produtoController.removerProduto(id);
      carregar();
    }
  };

  const filtrados = (produtos || []).filter((p) =>
    p.nome?.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="lista-produtos-page">
      <NavBarProdutos />
      <button className="btn-voltar" onClick={() => navigate(-1)}>
        ← Voltar
      </button>

      <h2>Lista de Produtos</h2>

      <div className="search-box">
        <input
          placeholder="Pesquisar produto..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <button className="btn-lupa">🔍</button>
      </div>

      <ProdutoList
        produtos={filtrados}
        onView={handleView}
        onEdit={handleEdit}
        onRemove={handleRemove}
      />
    </div>
  );
}
