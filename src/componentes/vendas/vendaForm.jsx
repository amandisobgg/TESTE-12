import React, { useState, useEffect } from "react";
import produtoController from "../../controller/produtoController";
import vendedorController from "../../controller/vendedorController";
import vendaController from "../../controller/vendaController";
import VendaItem from "./vendaItem";
import "../../styles/registroVendas.css";

export default function VendaForm() {
  const [produtos, setProdutos] = useState([]);
  const [vendedores, setVendedores] = useState([]);
  const [itens, setItens] = useState([]);
  const [formaPagamento, setFormaPagamento] = useState("");
  const [vendedorId, setVendedorId] = useState("");
  const [data, setData] = useState("");

  useEffect(() => {
    setProdutos(produtoController.listarProdutos() || []);
    setVendedores(vendedorController.listarVendedores() || []);
  }, []);

  const adicionarItem = () => {
    setItens([...itens, { id: Date.now(), produtoId: "", quantidade: 1 }]);
  };

  const atualizarItem = (id, campo, valor) => {
    setItens(itens.map(i => (i.id === id ? { ...i, [campo]: valor } : i)));
  };

  const excluirItem = (id) => {
    setItens(itens.filter(i => i.id !== id));
  };

  const calcularTotal = () => {
    return itens
      .reduce((total, item) => {
        const produto = produtos.find(p => p.id == item.produtoId);
        if (!produto) return total;
        return total + produto.preco * item.quantidade;
      }, 0)
      .toFixed(2);
  };

  const salvar = () => {
    if (!data || !vendedorId || itens.length === 0) {
      alert("Preencha todos os campos!");
      return;
    }

    vendaController.salvarVenda({
      data,
      vendedorId,
      formaPagamento,
      itens,
      total: calcularTotal(),
    });

    alert("Venda registrada com sucesso!");
    setItens([]);
  };

  return (
    <div className="venda-form">
      <h2>Registro de Vendas</h2>

      <button className="btn-add" onClick={adicionarItem}>
        + Adicionar Produto
      </button>

      {itens.map(item => (
        <VendaItem
          key={item.id}
          item={item}
          produtos={produtos}
          atualizarItem={atualizarItem}
          excluirItem={excluirItem}
        />
      ))}

      <div className="form-group">
        <label>Data da Venda:</label>
        <input type="date" value={data} onChange={e => setData(e.target.value)} />
      </div>

      <div className="form-group">
        <label>Forma de Pagamento:</label>
        <select value={formaPagamento} onChange={e => setFormaPagamento(e.target.value)}>
          <option value="">Selecione</option>
          <option>Dinheiro</option>
          <option>Pix</option>
          <option>Cartão de Crédito</option>
          <option>Cartão de Débito</option>
        </select>
      </div>

      <div className="form-group">
        <label>Vendedor:</label>
        <select value={vendedorId} onChange={e => setVendedorId(e.target.value)}>
          <option value="">Selecione</option>
          {vendedores.map(v => (
            <option key={v.id} value={v.id}>
              {v.nome}
            </option>
          ))}
        </select>
      </div>

      <h3>Total: R$ {calcularTotal()}</h3>

      <button className="btn-salvar" onClick={salvar}>
        Salvar Venda
      </button>
    </div>
  );
}