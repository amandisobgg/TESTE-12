import React from "react";
import "./vendaItem.css";

export default function VendaItem({ item, produtos, atualizarItem, excluirItem }) {
  return (
    <div className="venda-item">
      <select
        value={item.produtoId}
        onChange={e => atualizarItem(item.id, "produtoId", e.target.value)}
      >
        <option value="">Escolher Produto</option>
        {produtos.map(p => (
          <option key={p.id} value={p.id}>
            {p.nome} - R$ {p.preco}
          </option>
        ))}
      </select>

      <input
        type="number"
        min="1"
        value={item.quantidade}
        onChange={e => atualizarItem(item.id, "quantidade", Number(e.target.value))}
      />

      <button
        className="btn-excluir"
        onClick={() => excluirItem(item.id)}
      >
        Excluir
      </button>
    </div>
  );
}