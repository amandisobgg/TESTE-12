import React from "react";
import ProdutoForm from "../componentes/produtos/produtoForm";
import NavBarProdutos from "../componentes/NavBar/navBarProdutos";
import "./produtoPage.css";

function ProdutoPage() {
  return (
    <div className="produto-page">
      <NavBarProdutos />
      <h2>Cadastro de Produtos</h2>
      <ProdutoForm />
    </div>
  );
}

export default ProdutoPage;