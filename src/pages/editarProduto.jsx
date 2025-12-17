import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import produtoController from "../controller/produtoController";
import NavBarProdutos from "../componentes/NavBar/navBarProdutos";
import "./editarProduto.css";

export default function EditarProduto() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);

  useEffect(() => {
    const p = produtoController.buscarPorId(id);
    if (p) setForm({ ...p });
  }, [id]);

  if (!form) return (
    <div>
      <NavBarProdutos />
      <p>Carregando...</p>
    </div>
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    produtoController.atualizarProduto(form);
    alert("Atualizado com sucesso!");
    navigate("/produtos/lista");
  };

  return (
    <div className="edita-page">
      <NavBarProdutos />
      <button onClick={() => navigate(-1)} className="btn-voltar">← Voltar</button>

      <form className="edit-form" onSubmit={handleSave}>
        <h2>Editar Produto</h2>

        <input name="nome" placeholder="Nome" value={form.nome} onChange={handleChange} required />
        <input name="descricao" placeholder="Descrição" value={form.descricao} onChange={handleChange} />
        <input name="categoria" placeholder="Categoria" value={form.categoria} onChange={handleChange} />
        <input name="preco" type="number" placeholder="Preço" value={form.preco} onChange={handleChange} />
        <input name="estoque" type="number" placeholder="Estoque" value={form.estoque} onChange={handleChange} />

        <button type="submit" className="btn-salvar">Salvar</button>
      </form>
    </div>
  );
}