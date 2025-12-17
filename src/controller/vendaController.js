// src/controller/vendaController.js
import { getVendas, setVendas } from "../storage/vendaStorage.js";

const listarVendas = () => getVendas();
const adicionarVenda = (venda) => {
  const vendas = getVendas() || [];
  vendas.push({ id: Date.now(), ...venda });
  setVendas(vendas);
};
const removerVenda = (id) => {
  const vendas = getVendas() || [];
  const novasVendas = vendas.filter(v => v.id !== id);
  setVendas(novasVendas);
};

export default {
  listarVendas,
  adicionarVenda,
  removerVenda
};
