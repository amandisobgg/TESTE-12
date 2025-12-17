// src/componentes/vendas/vendaList.jsx
import React from "react";
import "./vendaList.css";

export default function VendaList({ vendas, onView, onEdit, onRemove }) {
  return (
    <table className="venda-list">
      <thead>
        <tr>
          <th>Produtos</th>
          <th>Vendedor</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        {vendas.map((venda) => (
          <tr key={venda.id}>
            <td>{venda.produtos.map(p => p.nome).join(", ")}</td>
            <td>{venda.vendedor}</td>
            <td>
              <button onClick={() => onView(venda)}>👁️</button>
              <button onClick={() => onEdit(venda)}>✏️</button>
              <button onClick={() => onRemove(venda.id)}>❌</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}