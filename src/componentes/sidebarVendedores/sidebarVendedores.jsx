// src/componentes/sidebarVendedores/sidebarVendedores.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./sidebarVendedores.css";

export default function SidebarVendedores() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const items = [
    { label: "Home", path: "/" },
    { label: "Lista de Vendedores", path: "/vendedores/lista" },
    { label: "Cadastro de Vendedores", path: "/vendedores" },
  ];

  return (
    <div className="menu-vendedores">
      <button className="menu-btn" onClick={() => setOpen(o => !o)}>☰</button>
      {open && (
        <div className="menu-list">
          {items.map(it => (
            <button key={it.path} onClick={() => { setOpen(false); navigate(it.path); }}>
              {it.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}