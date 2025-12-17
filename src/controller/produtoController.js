// src/controller/produtoController.js

import Produto from "../model/produto";
import produtoDAO from "../DAO/produtoDAO";

class ProdutoController {

  adicionarProduto(dados) {
    const produto = new Produto(
      dados.nome,
      Number(dados.preco),
      Number(dados.estoque),
      dados.categoria,
      dados.descricao
    );

    produtoDAO.add(produto);
    return produto;
  }

  listarProdutos() {
    return produtoDAO.findAll();
  }

  buscarPorId(id) {
    return produtoDAO.findById(id);
  }

  removerProduto(id) {
    produtoDAO.remove(id);
  }

  atualizarProduto(produtoAtualizado) {
    produtoDAO.update(produtoAtualizado);
  }
}

export default new ProdutoController();