// src/controller/vendedorController.js
import vendedorDAO from "../DAO/vendedorDAO";
import Vendedor from "../model/vendedor";

class VendedorController {
  listarVendedores() {
    return vendedorDAO.findAll();
  }

  adicionarVendedor(dados) {
    const vend = new Vendedor(dados);
    return vendedorDAO.save(vend);
  }

  buscarPorId(id) {
    return vendedorDAO.findById(id);
  }

  atualizarVendedor(dados) {
    const vend = new Vendedor(dados);
    return vendedorDAO.save(vend);
  }

  removerVendedor(id) {
    return vendedorDAO.remove(id);
  }
}

export default new VendedorController();