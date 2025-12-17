import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import vendedorController from "../controller/vendedorController";
import NavBarVendedores from "../componentes/NavBar/navBarVendedores";
import "./editaVendedor.css";

export default function EditarVendedor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);

  useEffect(() => {
    const v = vendedorController.buscarPorId(id);
    if (v) setForm({ ...v });
  }, [id]);

  if (!form) return (
    <div>
      <NavBarVendedores />
      <p>Carregando...</p>
    </div>
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    vendedorController.atualizarVendedor(form);
    alert("Atualizado com sucesso!");
    navigate("/vendedores/lista");
  };

  return (
    <div className="edita-page">
      <NavBarVendedores />
      <button onClick={() => navigate(-1)} className="btn-voltar">← Voltar</button>

      <form className="edit-form" onSubmit={handleSave}>
        <h2>Editar Vendedor</h2>

        <input name="nome" value={form.nome} onChange={handleChange} required />
        <input name="cpf" value={form.cpf} onChange={handleChange} required />
        <input name="email" value={form.email} onChange={handleChange} />
        <input name="telefone" value={form.telefone} onChange={handleChange} />
        <input name="cep" value={form.cep} onChange={handleChange} />
        <input name="logradouro" value={form.logradouro} onChange={handleChange} />
        <input name="bairro" value={form.bairro} onChange={handleChange} />
        <input name="cidade" value={form.cidade} onChange={handleChange} />
        <input name="uf" value={form.uf} onChange={handleChange} />
        <input name="cargo" value={form.cargo} onChange={handleChange} />
        <input name="salario" type="number" value={form.salario} onChange={handleChange} />
        <input name="admissao" type="date" value={form.admissao} onChange={handleChange} />

        <button type="submit" className="btn-salvar">Salvar</button>
      </form>
    </div>
  );
}