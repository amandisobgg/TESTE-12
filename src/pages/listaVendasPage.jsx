import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import VendaList from "../componentes/vendas/vendaList";
import vendaController from "../controller/vendaController";
import NavBarVendasProdutos from "../componentes/NavBar/navBarVendasProdutos";
import "./registroVendasPage.css";

export default function ListaVendasPage() {
  const [vendas, setVendas] = useState([]);
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  const carregar = () => {
    setVendas(vendaController.listarVendas() || []);
  };

  useEffect(() => { carregar(); }, []);

  const handleView = (venda) => alert(JSON.stringify(venda, null, 2));
  const handleEdit = (venda) => alert("Implementar edição");
  const handleRemove = (id) => {
    if (window.confirm("Deseja realmente excluir esta venda?")) {
      vendaController.removerVenda(id);
      carregar();
    }
  };

  const filtrados = (vendas || []).filter((v) =>
    v.produtos?.some(p => p.nome?.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <div className="registro-vendas-page">
      <NavBarVendasProdutos />

      <button className="btn-voltar" onClick={() => navigate(-1)}>← Voltar</button>

      <h2>Lista de Vendas</h2>

      <div className="search-box">
        <input
          placeholder="Pesquisar venda..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <button className="btn-lupa">🔍</button>
      </div>

      <VendaList
        vendas={filtrados}
        onView={handleView}
        onEdit={handleEdit}
        onRemove={handleRemove}
      />
    </div>
  );
}
