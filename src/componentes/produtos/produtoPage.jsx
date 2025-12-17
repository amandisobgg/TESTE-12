import React, { useEffect, useState } from "react";
import ProdutoForm from "../componentes/produtos/produtoForm";
import ProdutoList from "../componentes/produtos/produtoList";
import produtoController from "../controller/produtoController";

import NavBarProdutos from "../componentes/NavBar/navBarProdutos";

export default function ProdutoPage() {
  const [produtos, setProdutos] = useState([]);

  const carregarProdutos = () => {
    setProdutos(produtoController.listarProdutos());
  };

  useEffect(() => {
    carregarProdutos();
  }, []);

  const remover = (id) => {
    produtoController.removerProduto(id);
    carregarProdutos();
  };

  return (
    <div className="produto-page">
      <NavBarProdutos />

      <h2>Cadastro de Produtos</h2>

      <ProdutoForm atualizarLista={carregarProdutos} />

      <ProdutoList
        produtos={produtos}
        onView={(p) => console.log("VER", p)}
        onEdit={(p) => console.log("EDITAR", p)}
        onRemove={remover}
      />
    </div>
  );
}