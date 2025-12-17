import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import produtoController from "../controller/produtoController";
import NavBarProdutos from "../componentes/NavBar/navBarProdutos";
import "./visualizaProduto.css";

export default function VisualizaProduto() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [produto, setProduto] = useState(null);

  useEffect(() => {
    const p = produtoController.buscarPorId(id);
    setProduto(p);
  }, [id]);

  if (!produto) return (
    <div className="view-page">
      <NavBarProdutos />
      <p>Produto não encontrado.</p>
    </div>
  );

  return (
    <div className="view-page">
      <NavBarProdutos />
      <button onClick={() => navigate(-1)} className="btn-voltar">← Voltar</button>

      <h2>Dados do Produto</h2>

      <div className="dados">
        <p><strong>Nome:</strong> {produto.nome}</p>
        <p><strong>Descrição:</strong> {produto.descricao}</p>
        <p><strong>Categoria:</strong> {produto.categoria}</p>
        <p><strong>Preço:</strong> R$ {produto.preco}</p>
        <p><strong>Estoque:</strong> {produto.estoque}</p>
      </div>
    </div>
  );
}