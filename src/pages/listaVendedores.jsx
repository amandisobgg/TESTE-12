import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import vendedorController from "../controller/vendedorController";
import NavBarVendedores from "../componentes/NavBar/navBarVendedores";
import VendedorList from "../componentes/vendedores/vendedorList";
import "./listaVendedor.css";

export default function ListaVendedoresPage() {
  const [vendedores, setVendedores] = useState([]);
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  const carregar = () => {
    setVendedores(vendedorController.listarVendedores() || []);
  };

  useEffect(() => { carregar(); }, []);

  const handleView = (v) => navigate(`/vendedores/ver/${v.id}`);
  const handleEdit = (v) => navigate(`/vendedores/editar/${v.id}`);
  const handleRemove = (id) => {
    if (window.confirm("Deseja realmente excluir este vendedor?")) {
      vendedorController.removerVendedor(id);
      carregar();
    }
  };

  const filtrados = (vendedores || []).filter(v => v.nome?.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="lista-vendedores-page">
      <NavBarVendedores />
      <button className="btn-voltar" onClick={() => navigate(-1)}>← Voltar</button>

      <h2>Lista de Vendedores</h2>

      <div className="search-box">
        <input placeholder="Pesquisar vendedor..." value={q} onChange={(e) => setQ(e.target.value)} />
        <button className="btn-lupa">🔍</button>
      </div>

      <VendedorList vendedores={filtrados} onView={handleView} onEdit={handleEdit} onRemove={handleRemove} />
    </div>
  );
}