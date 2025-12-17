import React, { useState } from "react";
import produtoController from "../../controller/produtoController";
import "./produtoForm.css";

function ProdutoForm({ atualizarLista }) {
  const [formData, setFormData] = useState({
    nome: "",
    preco: "",
    estoque: "",
    categoria: "",
    descricao: "",
  });

  const [mensagem, setMensagem] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    produtoController.adicionarProduto(formData);

    if (atualizarLista) atualizarLista();

    setMensagem("Produto salvo com sucesso!");

    setTimeout(() => setMensagem(""), 2000);

    setFormData({
      nome: "",
      preco: "",
      estoque: "",
      categoria: "",
      descricao: "",
    });
  };

  return (
    <form className="produto-form" onSubmit={handleSubmit}>
      <h3>Cadastrar Produto</h3>

      {mensagem && <p className="mensagem-sucesso">{mensagem}</p>}

      <input name="nome" placeholder="Nome" value={formData.nome} onChange={handleChange} required />

      <input name="preco" type="number" placeholder="Preço" value={formData.preco} onChange={handleChange} required />

      <input name="estoque" type="number" placeholder="Estoque" value={formData.estoque} onChange={handleChange} required />

      <input name="categoria" placeholder="Categoria" value={formData.categoria} onChange={handleChange} />

      <textarea name="descricao" placeholder="Descrição" value={formData.descricao} onChange={handleChange} />

      <button type="submit">Cadastrar Produto</button>
    </form>
  );
}

export default ProdutoForm;