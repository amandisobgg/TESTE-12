// src/vendedores/vendedorList.jsx
import React from "react";
import "./vendedorList.css";

export default function VendedorList({ vendedores, onView, onEdit, onRemove }) {
  return (
    <table className="tabela-vendedores">
      <thead>
        <tr>
          <th>Nome</th>
          <th>CPF</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        {vendedores.length === 0 ? (
          <tr><td colSpan="3">Nenhum vendedor cadastrado</td></tr>
        ) : (
          vendedores.map(v => (
            <tr key={v.id}>
              <td>{v.nome}</td>
              <td>{v.cpf}</td>
              <td className="acoes">
                <button className="btn view" onClick={() => onView(v)}>👁️</button>
                <button className="btn edit" onClick={() => onEdit(v)}>✏️</button>
                <button className="btn remove" onClick={() => onRemove(v.id)}>❌</button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}